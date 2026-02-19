$("#locale").val(Grocy.UserSettings.locale);

var defaultDateFormat = "YYYY-MM-DD";
var dateInputFormat = Grocy.UserSettings.date_input_format || defaultDateFormat;
var useInputFormatForDisplay = BoolVal(Grocy.UserSettings.date_display_use_input_format);
var dateDisplayFormat = Grocy.UserSettings.date_display_format || dateInputFormat;

$("#date-input-format").val(dateInputFormat);

if (useInputFormatForDisplay)
{
	dateDisplayFormat = dateInputFormat;
}

$("#date-display-format").val(dateDisplayFormat);
$("#date-display-use-input-format").prop("checked", useInputFormatForDisplay);
$("#date-display-format").prop("disabled", useInputFormatForDisplay);

$("#date-display-use-input-format").on("change", function()
{
	var enabled = $(this).is(":checked");
	$("#date-display-format").prop("disabled", enabled);

	if (enabled)
	{
		var currentInputFormat = $("#date-input-format").val() || defaultDateFormat;
		$("#date-display-format").val(currentInputFormat);
		Grocy.FrontendHelpers.SaveUserSetting("date_display_format", currentInputFormat, true);
	}
});

$("#date-input-format").on("change", function()
{
	if ($("#date-display-use-input-format").is(":checked"))
	{
		var currentInputFormat = $("#date-input-format").val() || defaultDateFormat;
		$("#date-display-format").val(currentInputFormat);
		Grocy.FrontendHelpers.SaveUserSetting("date_display_format", currentInputFormat, true);
	}
});

RefreshLocaleNumberInput();
