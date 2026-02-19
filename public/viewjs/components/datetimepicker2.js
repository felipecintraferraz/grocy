Grocy.Components.DateTimePicker2 = {};

Grocy.Components.DateTimePicker2.GetInputElement = function()
{
	return $('.datetimepicker2').find('input').not(".form-check-input");
}

Grocy.Components.DateTimePicker2.GetDateInputFormat = function()
{
	if (Grocy.UserSettings && Grocy.UserSettings.date_input_format)
	{
		return Grocy.UserSettings.date_input_format;
	}

	return "YYYY-MM-DD";
}

Grocy.Components.DateTimePicker2.GetDateDisplayFormat = function()
{
	var inputFormat = Grocy.Components.DateTimePicker2.GetDateInputFormat();

	if (Grocy.UserSettings && BoolVal(Grocy.UserSettings.date_display_use_input_format))
	{
		return inputFormat;
	}

	if (Grocy.UserSettings && Grocy.UserSettings.date_display_format)
	{
		return Grocy.UserSettings.date_display_format;
	}

	return inputFormat;
}

Grocy.Components.DateTimePicker2.IsDateOnlyInputElement = function(inputElement)
{
	return inputElement.data("is-date-only") === true;
}

Grocy.Components.DateTimePicker2.TryParseDateOnlyInputToIso = function(value, displayFormat, inputFormat)
{
	var raw = value.trim();
	if (raw.length === 0)
	{
		return "";
	}

	if (raw === "x" || raw === "X")
	{
		return "2999-12-31";
	}

	if (raw.startsWith("+") || raw.startsWith("-"))
	{
		var lastCharacter = raw.slice(-1).toLowerCase();
		if (lastCharacter === "d" || lastCharacter === "m" || lastCharacter === "y")
		{
			var n = Number.parseInt(raw.substring(1, raw.length - 1));
			if (raw.startsWith("-"))
			{
				n = n * -1;
			}

			if (lastCharacter === "d")
			{
				return moment().add(n, "days").format("YYYY-MM-DD");
			}
			else if (lastCharacter === "m")
			{
				return moment().add(n, "months").format("YYYY-MM-DD");
			}
			else if (lastCharacter === "y")
			{
				return moment().add(n, "years").format("YYYY-MM-DD");
			}
		}
	}

	if (raw.length === 4 && $.isNumeric(raw))
	{
		var firstNumber = Number.parseInt(raw.substring(0, 2));
		var secondNumber = Number.parseInt(raw.substring(2, 4));

		var currentYear = (new Date()).getFullYear();

		var date = null;
		if (inputFormat && inputFormat.startsWith("DD"))
		{
			if (firstNumber >= 1 && firstNumber <= 31 && secondNumber >= 1 && secondNumber <= 12)
			{
				date = moment(currentYear.toString() + "-" + raw.substring(2, 4) + "-" + raw.substring(0, 2), "YYYY-MM-DD", true);
			}
		}
		else
		{
			if (firstNumber >= 1 && firstNumber <= 12 && secondNumber >= 1 && secondNumber <= 31)
			{
				date = moment(currentYear.toString() + raw, "YYYYMMDD", true);
			}
		}

		if (date && date.isValid())
		{
			if (date.isBefore(moment(), "day"))
			{
				date.add(1, "year");
			}
			return date.format("YYYY-MM-DD");
		}
	}

	if (raw.length === 8 && $.isNumeric(raw))
	{
		if (inputFormat && inputFormat.replace(/\//g, "") === "DDMMYYYY")
		{
			var dd = raw.substring(0, 2);
			var mm = raw.substring(2, 4);
			var yyyy = raw.substring(4, 8);
			var parsed = moment(yyyy + "-" + mm + "-" + dd, "YYYY-MM-DD", true);
			if (parsed.isValid())
			{
				return parsed.format("YYYY-MM-DD");
			}
		}

		var legacy = moment(raw, "YYYYMMDD", true);
		if (legacy.isValid())
		{
			return legacy.format("YYYY-MM-DD");
		}
	}

	if (raw.length === 7 && $.isNumeric(raw.substring(0, 6)) && (raw.substring(6, 7).toLowerCase() === "e" || raw.substring(6, 7) === "+"))
	{
		var endOfMonth = moment(raw.substring(0, 4) + "-" + raw.substring(4, 6) + "-01", "YYYY-MM-DD", true).endOf("month");
		if (endOfMonth.isValid())
		{
			return endOfMonth.format("YYYY-MM-DD");
		}
	}

	var formats = [];
	if (displayFormat)
	{
		formats.push(displayFormat);
	}
	if (inputFormat && inputFormat !== displayFormat)
	{
		formats.push(inputFormat);
	}
	formats.push("YYYY-MM-DD");

	for (var i = 0; i < formats.length; i++)
	{
		var fmt = formats[i];
		var parsed = moment(raw, fmt, true);
		if (parsed.isValid())
		{
			return parsed.format("YYYY-MM-DD");
		}
	}

	return null;
}

Grocy.Components.DateTimePicker2.GetValue = function()
{
	var inputElement = Grocy.Components.DateTimePicker2.GetInputElement();

	if (Grocy.Components.DateTimePicker2.IsDateOnlyInputElement(inputElement))
	{
		var isoValue = inputElement.data("iso-value");
		if (isoValue !== undefined && isoValue !== null && isoValue.toString().length > 0)
		{
			return isoValue.toString();
		}

		var parsedIso = Grocy.Components.DateTimePicker2.TryParseDateOnlyInputToIso(inputElement.val(), inputElement.data("format"), Grocy.Components.DateTimePicker2.GetDateInputFormat());
		if (parsedIso !== null)
		{
			inputElement.data("iso-value", parsedIso);
			return parsedIso;
		}
	}

	return inputElement.val();
}

Grocy.Components.DateTimePicker2.SetValue = function(value, inputElement = Grocy.Components.DateTimePicker2.GetInputElement())
{
	// "Click" the shortcut checkbox when the desired value is
	// not the shortcut value and it is currently set
	var shortcutValue = $("#datetimepicker2-shortcut").data("datetimepicker-shortcut-value");
	if (value != shortcutValue && $("#datetimepicker2-shortcut").is(":checked"))
	{
		$("#datetimepicker2-shortcut").click();
	}
	inputElement.val(value);
	inputElement.keyup();
}

Grocy.Components.DateTimePicker2.Clear = function()
{
	Grocy.Components.DateTimePicker2.Init(true);

	Grocy.Components.DateTimePicker2.GetInputElement().val("");

	// "Click" the shortcut checkbox when the desired value is
	// not the shortcut value and it is currently set
	value = "";
	var shortcutValue = $("#datetimepicker2-shortcut").data("datetimepicker2-shortcut-value");
	if (value != shortcutValue && $("#datetimepicker2-shortcut").is(":checked"))
	{
		$("#datetimepicker2-shortcut").click();
	}

	$('#datetimepicker2-timeago').text('');
}

Grocy.Components.DateTimePicker2.ChangeFormat = function(format)
{
	$(".datetimepicker2").datetimepicker("destroy");
	var inputElement = Grocy.Components.DateTimePicker2.GetInputElement();
	inputElement.data("format", format);

	if (format === "YYYY-MM-DD")
	{
		inputElement.data("is-date-only", true);
		inputElement.data("iso-format", "YYYY-MM-DD");
		inputElement.data("format", Grocy.Components.DateTimePicker2.GetDateDisplayFormat());
	}
	else
	{
		inputElement.data("is-date-only", false);
		inputElement.removeData("iso-format");
		inputElement.removeData("iso-value");
	}

	Grocy.Components.DateTimePicker2.Init();

	if (format == "YYYY-MM-DD")
	{
		Grocy.Components.DateTimePicker2.GetInputElement().addClass("date-only-datetimepicker2");
	}
	else
	{
		Grocy.Components.DateTimePicker2.GetInputElement().removeClass("date-only-datetimepicker2");
	}
}

Grocy.Components.DateTimePicker2.Init = function(reInit = false)
{
	if (reInit)
	{
		$(".datetimepicker2").datetimepicker("destroy");
	}

	$(".datetimepicker2").each(function()
	{
		var inputElement = $(this).find("input");
		var declaredFormat = inputElement.data("format");

		if (declaredFormat === "YYYY-MM-DD" || inputElement.data("iso-format") === "YYYY-MM-DD")
		{
			inputElement.data("is-date-only", true);
			inputElement.data("iso-format", "YYYY-MM-DD");
			inputElement.data("format", Grocy.Components.DateTimePicker2.GetDateDisplayFormat());
		}
		else
		{
			inputElement.data("is-date-only", false);
		}

		var format = inputElement.data("format");
		var startDate = null;
		if (inputElement.data("init-with-now") === true)
		{
			startDate = moment().format(format);
		}
		if (inputElement.data("init-value") && inputElement.data("init-value").length > 0)
		{
			startDate = moment(inputElement.data("init-value")).format(format);
		}

		var limitDate = moment("2999-12-31 23:59:59");
		if (inputElement.data("limit-end-to-now") === true)
		{
			limitDate = moment();
		}

		$(this).datetimepicker(
			{
				format: format,
				buttons: {
					showToday: inputElement.data("limit-end-to-now") !== true,
					showClose: true
				},
				calendarWeeks: Grocy.CalendarShowWeekNumbers,
				maxDate: limitDate,
				locale: moment.locale(),
				defaultDate: startDate,
				useCurrent: false,
				icons: {
					time: 'fa-solid fa-clock',
					date: 'fa-solid fa-calendar',
					up: 'fa-solid fa-arrow-up',
					down: 'fa-solid fa-arrow-down',
					previous: 'fa-solid fa-chevron-left',
					next: 'fa-solid fa-chevron-right',
					today: 'fa-solid fa-calendar-day',
					clear: 'fa-solid fa-trash-can',
					close: 'fa-solid fa-check'
				},
				sideBySide: true,
				keyBinds: {
					up: function(widget) { },
					down: function(widget) { },
					'control up': function(widget) { },
					'control down': function(widget) { },
					left: function(widget) { },
					right: function(widget) { },
					pageUp: function(widget) { },
					pageDown: function(widget) { },
					enter: function(widget) { },
					escape: function(widget) { },
					'control space': function(widget) { },
					t: function(widget) { },
					'delete': function(widget) { }
				}
			});
	});
}
Grocy.Components.DateTimePicker2.Init();

Grocy.Components.DateTimePicker2.GetInputElement().on('keyup', function(e)
{
	$('.datetimepicker2').datetimepicker('hide');

	var inputElement = $(e.currentTarget)
	var value = inputElement.val();
	var format = inputElement.data('format');
	var nextInputElement = $(inputElement.data('next-input-selector'));
	var isDateOnly = Grocy.Components.DateTimePicker2.IsDateOnlyInputElement(inputElement);
	var dateInputFormat = Grocy.Components.DateTimePicker2.GetDateInputFormat();

	if (!nextInputElement.is("input"))
	{
		nextInputElement = nextInputElement.find("input");
	}

	// If input is empty and any arrow key is pressed, set date to today
	if (value.length === 0 && (e.keyCode === 38 || e.keyCode === 40 || e.keyCode === 37 || e.keyCode === 39))
	{
		Grocy.Components.DateTimePicker2.SetValue(moment(new Date(), format, true).format(format), inputElement);
		nextInputElement.focus();
	}
	else if (value === 'x' || value === 'X') // Shorthand for never overdue
	{
		Grocy.Components.DateTimePicker2.SetValue(moment('2999-12-31 23:59:59').format(format), inputElement);
		nextInputElement.focus();
	}
	else if ((value.startsWith("+") || value.startsWith("-"))) // Shorthand for [+/-]n[d/m/y]
	{
		var lastCharacter = value.slice(-1).toLowerCase();

		if (lastCharacter == "d" || lastCharacter == "m" || lastCharacter == "y")
		{
			var n = Number.parseInt(value.substring(1, value.length - 1));
			if (value.startsWith("-"))
			{
				n = n * -1;
			}

			if (lastCharacter == "d")
			{
				Grocy.Components.DateTimePicker2.SetValue(moment().add(n, "days").format(format));
				nextInputElement.focus();
			}
			else if (lastCharacter == "m")
			{
				Grocy.Components.DateTimePicker2.SetValue(moment().add(n, "months").format(format));
				nextInputElement.focus();
			}
			else if (lastCharacter == "y")
			{
				Grocy.Components.DateTimePicker2.SetValue(moment().add(n, "years").format(format));
				nextInputElement.focus();
			}
		}
	}
	else if (value.length === 4 && $.isNumeric(value) && (!isDateOnly || !dateInputFormat.startsWith("DD")) && Number.parseInt(value.substring(0, 2)) >= 1 && Number.parseInt(value.substring(0, 2)) <= 12) // Shorthand for MMDD
	{
		var date = moment((new Date()).getFullYear().toString() + value);
		if (date.isBefore(moment()))
		{
			date.add(1, "year");
		}
		Grocy.Components.DateTimePicker2.SetValue(date.format(format), inputElement);
		nextInputElement.focus();
	}
	else if (value.length === 8 && $.isNumeric(value) && (!isDateOnly || dateInputFormat.replace(/\//g, "") !== "DDMMYYYY")) // Shorthand for YYYYMMDD
	{
		Grocy.Components.DateTimePicker2.SetValue(value.replace(/(\d{4})(\d{2})(\d{2})/, '$1-$2-$3'), inputElement);
		nextInputElement.focus();
	}
	else if (value.length === 7 && $.isNumeric(value.substring(0, 6)) && (value.substring(6, 7).toLowerCase() === "e" || value.substring(6, 7) === "+")) // Shorthand for YYYYMM[e/+]
	{
		var date = moment(value.substring(0, 4) + "-" + value.substring(4, 6) + "-01").endOf("month");
		Grocy.Components.DateTimePicker2.SetValue(date.format(format), inputElement);
		nextInputElement.focus();
	}
	else
	{
		var dateObj = moment(value, format, true);
		if (dateObj.isValid())
		{
			if (e.shiftKey)
			{
				// WITH shift modifier key

				if (e.keyCode === 38) // Up
				{
					Grocy.Components.DateTimePicker2.SetValue(dateObj.add(-1, 'months').format(format), inputElement);
				}
				else if (e.keyCode === 40) // Down
				{
					Grocy.Components.DateTimePicker2.SetValue(dateObj.add(1, 'months').format(format), inputElement);
				}
				else if (e.keyCode === 37) // Left
				{
					Grocy.Components.DateTimePicker2.SetValue(dateObj.add(-1, 'years').format(format), inputElement);
				}
				else if (e.keyCode === 39) // Right
				{
					Grocy.Components.DateTimePicker2.SetValue(dateObj.add(1, 'years').format(format), inputElement);
				}
			}
			else
			{
				// WITHOUT shift modifier key

				if (e.keyCode === 38) // Up
				{
					Grocy.Components.DateTimePicker2.SetValue(dateObj.add(-1, 'days').format(format), inputElement);
				}
				else if (e.keyCode === 40) // Down
				{
					Grocy.Components.DateTimePicker2.SetValue(dateObj.add(1, 'days').format(format), inputElement);
				}
				else if (e.keyCode === 37) // Left
				{
					Grocy.Components.DateTimePicker2.SetValue(dateObj.add(-1, 'weeks').format(format), inputElement);
				}
				else if (e.keyCode === 39) // Right
				{
					Grocy.Components.DateTimePicker2.SetValue(dateObj.add(1, 'weeks').format(format), inputElement);
				}
			}
		}
	}

	if (isDateOnly)
	{
		var isoValue = Grocy.Components.DateTimePicker2.TryParseDateOnlyInputToIso(inputElement.val(), format, dateInputFormat);
		if (isoValue === null)
		{
			inputElement.data("iso-value", null);
		}
		else
		{
			inputElement.data("iso-value", isoValue);
			if (isoValue.length > 0)
			{
				inputElement.val(moment(isoValue, "YYYY-MM-DD", true).format(format));
			}
		}
	}

	$('#datetimepicker2-timeago').attr("datetime", Grocy.Components.DateTimePicker2.GetValue());
	RefreshContextualTimeago(".datetimepicker2-wrapper");

	//Custom validation
	value = Grocy.Components.DateTimePicker2.GetValue();
	dateObj = moment(value, isDateOnly ? "YYYY-MM-DD" : format, true);
	var element = inputElement[0];
	if (!dateObj.isValid())
	{
		if ($(element).hasAttr("required"))
		{
			element.setCustomValidity("error");
		}
	}
	else
	{
		if (Grocy.Components.DateTimePicker2.GetInputElement().data('limit-end-to-now') === true && dateObj.isAfter(moment()))
		{
			element.setCustomValidity("error");
		}
		else if (Grocy.Components.DateTimePicker2.GetInputElement().data('limit-start-to-now') === true && dateObj.isBefore(moment()))
		{
			element.setCustomValidity("error");
		}
		else
		{
			element.setCustomValidity("");
		}

		var earlierThanLimit = Grocy.Components.DateTimePicker2.GetInputElement().data("earlier-than-limit");
		if (earlierThanLimit)
		{
			if (moment(value).isBefore(moment(earlierThanLimit)))
			{
				$("#datetimepicker-earlier-than-info").removeClass("d-none");
			}
			else
			{
				$("#datetimepicker-earlier-than-info").addClass("d-none");
			}
		}
	}

	// "Click" the shortcut checkbox when the shortcut value was
	// entered manually and it is currently not set
	var shortcutValue = $("#datetimepicker2-shortcut").data("datetimepicker2-shortcut-value");
	if (value == shortcutValue && !$("#datetimepicker2-shortcut").is(":checked"))
	{
		$("#datetimepicker2-shortcut").click();
	}
});

Grocy.Components.DateTimePicker2.GetInputElement().on('input', function(e)
{
	$('#datetimepicker2-timeago').attr("datetime", Grocy.Components.DateTimePicker2.GetValue());
	RefreshContextualTimeago(".datetimepicker2-wrapper");
});

$('.datetimepicker2').on('update.datetimepicker', function(e)
{
	Grocy.Components.DateTimePicker2.GetInputElement().trigger('input');
});

$('.datetimepicker2').on('hide.datetimepicker', function(e)
{
	Grocy.Components.DateTimePicker2.GetInputElement().trigger('input');
	Grocy.Components.DateTimePicker2.GetInputElement().trigger('change');
	Grocy.Components.DateTimePicker2.GetInputElement().trigger('keypress');
	Grocy.Components.DateTimePicker2.GetInputElement().trigger('keyup');
});

$("#datetimepicker2-shortcut").on("click", function()
{
	if (this.checked)
	{
		var value = $("#datetimepicker2-shortcut").data("datetimepicker2-shortcut-value");
		Grocy.Components.DateTimePicker2.SetValue(value);
		Grocy.Components.DateTimePicker2.GetInputElement().attr("readonly", "");
		$(Grocy.Components.DateTimePicker2.GetInputElement().data('next-input-selector')).focus();
	}
	else
	{
		Grocy.Components.DateTimePicker2.SetValue("");
		Grocy.Components.DateTimePicker2.GetInputElement().removeAttr("readonly");
		Grocy.Components.DateTimePicker2.GetInputElement().focus();
	}

	Grocy.Components.DateTimePicker2.GetInputElement().trigger('input');
	Grocy.Components.DateTimePicker2.GetInputElement().trigger('change');
	Grocy.Components.DateTimePicker2.GetInputElement().trigger('keypress');
});
