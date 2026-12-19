"use client";

import React, { useId } from "react";
import { CalendarIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

type DatePickerProps = {
  value?: Date;
  onSelect?: (item: string) => void;

  label?: string;
  placeholder?: string;

  className?: string;
  triggerClassName?: string;
  contentClassName?: string;
  inputClassName?: string;

  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";

  successMessage?: string;
  errorMessage?: string;
};

function formatDate(date: Date | undefined) {
  if (!date) {
    return "";
  }

  return date.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function isValidDate(date: Date | undefined) {
  if (!date) {
    return false;
  }
  return !isNaN(date.getTime());
}

export function DatePicker({
  value = undefined,
  onSelect = () => {},

  label = "",
  placeholder = "Date",

  className = "",
  triggerClassName = "",
  contentClassName = "",
  inputClassName = "",

  side = "bottom",
  align = "center",

  successMessage = "",
  errorMessage = "",
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false);
  const [date, setDate] = React.useState<Date | undefined>(value);
  const [month, setMonth] = React.useState<Date | undefined>(date);
  const [_value, _setValue] = React.useState(formatDate(date));

  const id = useId();

  return (
    <div className={`grid items-center gap-1.5  ${className}`}>
      {label && (
        <Label htmlFor={id} className="w-fit">
          {label}
        </Label>
      )}
      <div className="relative flex gap-2">
        <Input
          id={id}
          value={_value}
          placeholder={placeholder}
          className={`bg-background pr-10`}
          onChange={(e) => {
            const date = new Date(e.target.value);
            _setValue(e.target.value);
            if (isValidDate(date)) {
              setDate(date);
              setMonth(date);
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setOpen(true);
            }
          }}

        />
        <Popover open={open} onOpenChange={setOpen} modal={false}>
          <PopoverTrigger
            render={
              <Button
                id={`${id}-trigger`}
                variant="ghost"
                className="absolute top-1/2 right-2 size-6 -translate-y-1/2 cursor-pointer"
              >
                <CalendarIcon className="size-3.5" />
                <span className="sr-only">Select date</span>
              </Button>
            }
            className={` ${triggerClassName}`}
          ></PopoverTrigger>
          <PopoverContent
            className={`w-auto overflow-hidden p-0 ${contentClassName}`}
            side={side}
            align={align}
            alignOffset={-8}
            sideOffset={10}
          >
            <Calendar
              className={`${inputClassName}`}
              mode="single"
              selected={date}
              captionLayout="dropdown"
              month={month}
              onMonthChange={setMonth}
              onSelect={(date) => {
                setDate(date);
                _setValue(formatDate(date));
                setOpen(false);
                onSelect(formatDate(date));
              }}
            />
          </PopoverContent>
        </Popover>
      </div>
      {successMessage && <div className="valid-feedback text-green-600 text-xs">{successMessage}</div>}
      {errorMessage && <div className="invalid-feedback text-red-600 text-xs">{errorMessage}</div>}
    </div>
  );
}


// with allowInput version (not working)

// "use client";

// import React, { ReactElement, useState, useEffect } from "react";
// import { CalendarIcon } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import { Calendar } from "@/components/ui/calendar";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
// import { v4 as uuidv4 } from "uuid";

// type DatePickerDemoProps = {
//   value?: Date;
//   onSelect?: (item: string) => void;

//   label?: string;
//   placeholder?: string;

//   className?: string;
//   triggerClassName?: string;
//   contentClassName?: string;
//   inputClassName?: string;

//   side?: "top" | "right" | "bottom" | "left";
//   align?: "start" | "center" | "end";

//   successMessage?: string;
//   errorMessage?: string;
  
//   allowInput?: boolean;
// };

// function formatDate(date: Date | undefined) {
//   if (!date) {
//     return "";
//   }

//   return date.toLocaleDateString("en-US", {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//   });
// }

// function isValidDate(date: Date | undefined) {
//   if (!date) {
//     return false;
//   }
//   return !isNaN(date.getTime());
// }

// export function DatePickerDemo({
//   value = undefined,
//   onSelect = () => {},

//   label = "",
//   placeholder = "Date",

//   className = "",
//   triggerClassName = "",
//   contentClassName = "",
//   inputClassName = "",

//   side = "bottom",
//   align = "center",

//   successMessage = "",
//   errorMessage = "",

//   allowInput = true,
// }: DatePickerDemoProps) {
//   const [open, setOpen] = React.useState(false);
//   const [date, setDate] = React.useState<Date | undefined>(value);
//   const [month, setMonth] = React.useState<Date | undefined>(date);
//   const [_value, _setValue] = React.useState(formatDate(date));
//   const [id, setId] = useState("");

//   useEffect(() => setId(uuidv4()), []);

//   return (
//     <div className={`grid items-center gap-1.5  ${className}`}>
//       {label && (
//         <Label htmlFor={id} className="w-fit">
//           {label}
//         </Label>
//       )}
//       <div className="relative flex gap-2">
//         <Input
//           id={id}
//           value={_value}
//           placeholder={placeholder}
//           className={`bg-background pr-10 ${!allowInput ? "cursor-pointer" : ""}`}
//           onChange={(e) => {
//             if (!allowInput) return; // prevent typing if allowInput is false
//             const date = new Date(e.target.value);
//             _setValue(e.target.value);
//             if (isValidDate(date)) {
//               setDate(date);
//               setMonth(date);
//             }
//           }}
//           onKeyDown={(e) => {
//             if (e.key === "ArrowDown") {
//               e.preventDefault();
//               setOpen(true);
//             }
//           }}
//           onFocus={() => {
//             if (!allowInput) {
//               setOpen(true); // open calendar on focus if typing is disabled
//             }
//           }}
//           readOnly={!allowInput}
//         />
//         <Popover open={open} onOpenChange={setOpen} modal={false}>
//           <PopoverTrigger asChild className={` ${triggerClassName}`}>
//             <Button
//               id="date-picker"
//               variant="ghost"
//               className="absolute top-1/2 right-2 size-6 -translate-y-1/2 cursor-pointer"
//             >
//               <CalendarIcon className="size-3.5" />
//               <span className="sr-only">Select date</span>
//             </Button>
//           </PopoverTrigger>
//           <PopoverContent
//             className={`w-auto overflow-hidden p-0 ${contentClassName}`}
//             side={side}
//             align={align}
//             alignOffset={-8}
//             sideOffset={10}
//           >
//             <Calendar
//               className={`${inputClassName}`}
//               mode="single"
//               selected={date}
//               captionLayout="dropdown"
//               month={month}
//               onMonthChange={setMonth}
//               onSelect={(date) => {
//                 setDate(date);
//                 _setValue(formatDate(date));
//                 setOpen(false);
//                 onSelect(formatDate(date));
//               }}
//             />
//           </PopoverContent>
//         </Popover>
//       </div>
//       {successMessage && <div className="valid-feedback text-green-600 text-xs">{successMessage}</div>}
//       {errorMessage && <div className="invalid-feedback text-red-600 text-xs">{errorMessage}</div>}
//     </div>
//   );
// }
