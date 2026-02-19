@extends('layout.default')

@section('title', $__t('User settings'))

@section('content')
<div class="row">
	<div class="col">
		<h2 class="title">@yield('title')</h2>
	</div>
</div>

<hr class="my-2">

<div class="row">
	<div class="col-lg-4 col-md-8 col-12">

		<div class="form-group">
			<label for="locale">{{ $__t('Language') }}</label>
			<select class="custom-control custom-select user-setting-control"
				id="locale"
				data-setting-key="locale">
				<option value="">{{ $__t('Default') }}</option>
				@foreach($languages as $lang)
				<option value="{{ $lang }}"
					@if(GROCY_LOCALE==$lang)
					checked
					@endif>{{ $__t($lang) }}</option>
				@endforeach
			</select>
		</div>

		<div class="form-group">
			<label for="date-input-format">{{ $__t('Date input format') }}</label>
			<select class="custom-control custom-select user-setting-control"
				id="date-input-format"
				data-setting-key="date_input_format">
				<option value="YYYY-MM-DD">YYYY-MM-DD</option>
				<option value="DD/MM/YYYY">DD/MM/YYYY</option>
				<option value="DDMMYYYY">DDMMYYYY</option>
			</select>
		</div>

		<div class="form-group">
			<label for="date-display-format">{{ $__t('Date display format') }}</label>
			<select class="custom-control custom-select user-setting-control"
				id="date-display-format"
				data-setting-key="date_display_format">
				<option value="YYYY-MM-DD">YYYY-MM-DD</option>
				<option value="DD/MM/YYYY">DD/MM/YYYY</option>
				<option value="DDMMYYYY">DDMMYYYY</option>
			</select>

			<div class="custom-control custom-checkbox mt-2">
				<input class="form-check-input custom-control-input user-setting-control"
					type="checkbox"
					id="date-display-use-input-format"
					data-setting-key="date_display_use_input_format">
				<label class="form-check-label custom-control-label"
					for="date-display-use-input-format">{{ $__t('Use date input format for display') }}</label>
			</div>
		</div>

		<a href="{{ $U('/') }}"
			class="btn btn-success link-return">{{ $__t('OK') }}</a>
	</div>
</div>
@stop
