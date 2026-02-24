import React from "react";
import Datetime from "react-datetime";
import "react-datetime/css/react-datetime.css";
import { FieldError } from "react-hook-form";
import moment, { Moment } from "moment";

interface DatePickerProps {
  value: string | Moment;
  onChange: (value: string | Moment) => void;
  error?: FieldError;
}

const DatePicker: React.FC<DatePickerProps> = ({ value, onChange, error }) => {
  return (
    <div className="max-w-sm mb-5">
      <Datetime
        value={value}
        onChange={(val) => {
          if (moment.isMoment(val)) {
            onChange(val.format("YYYY-MM-DD"));
          }
        }}
        timeFormat={false}
        dateFormat="YYYY-MM-DD"
        inputProps={{
          placeholder: "YYYY-MM-DD",
          className: `bg-white border ${
            error ? "border-red-500 ring-red-500" : "border-gray-300"
          } text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5`,
        }}
      />
      {error && <p className="text-red-500 text-sm mt-1">{error.message}</p>}
    </div>
  );
};

export default DatePicker;
