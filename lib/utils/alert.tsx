import React from "react";
import { toast } from "@/components/ui/toast";
import { Check, X, AlertTriangle } from "lucide-react";

const formatDate = () => {
  const date = new Date(); // Get the current date and time
  const options: Intl.DateTimeFormatOptions = {
    weekday: "long", // Sunday
    // year: "numeric", // 2023
    month: "long", // December
    day: "2-digit", // 03
    hour: "2-digit", // 9:00
    minute: "2-digit", // 00
    hour12: true, // AM/PM
  };
  return new Intl.DateTimeFormat("en-US", options).format(date);
};

export const alert = (message: string) => {
  const id = toast.add({
    title: <span className="font-medium">{message}</span>,
    description: <span className="">{formatDate()}</span>,
    // timeout: 5000,
    //  type: "success",
    //  priority: "high",
    // data: { variant: "glass" },
    actionProps: {
      // children: "Undo",
      // onClick() {
      //   toast.close(id);
      // },
    },
  });
};

export const successAlert = (message: string) => {
  const id = toast.add({
    title: <span className="font-medium">{message}</span>,
    description: <span className="">{formatDate()}</span>,
    type: "success",
  });
};

export const warningAlert = (message: string) => {
  const id = toast.add({
    title: <span className="font-medium">{message}</span>,
    description: <span className="">{formatDate()}</span>,
    type: "warning",
  });
};

export const errorAlert = (message: string) => {
  const id = toast.add({
    title: <span className="font-medium">{message}</span>,
    description: <span className="">{formatDate()}</span>,
    type: "error",
  });
};

export const promiseAlert = (message: string, promise: Promise<any>) => {
      toast.promise(
      promise,
      {
        loading: "Loading…",
        success: (data) => `${data.message}`,
        error: (err) => `${err?.message || 'Something went wrong!'} `,
        // error: "Something went wrong.",
      }
    )
}



// Sonner

// import React from "react"
// import { toast } from "sonner"
// import { Check, X, AlertTriangle } from "lucide-react"

// const formatDate = () => {
//   const date = new Date() // Get the current date and time
//   const options: Intl.DateTimeFormatOptions = {
//     weekday: "long", // Sunday
//     year: "numeric", // 2023
//     month: "long", // December
//     day: "2-digit", // 03
//     hour: "2-digit", // 9:00
//     minute: "2-digit", // 00
//     hour12: true, // AM/PM
//   }
//   return new Intl.DateTimeFormat("en-US", options).format(date)
// }

// export const alert = (message: string) => {
//   toast(message, {
//     description: `${formatDate()}`,
//     action: {
//       label: "Close",
//       onClick: () => console.log("Close"),
//     },
//     className: "sonner-toast",
//   })
// }

// export const successAlert = (message: string) => {
//   toast(message, {
//     description: `${formatDate()}`,
//     action: {
//       label: "Close",
//       onClick: () => console.log("Close"),
//     },
//     duration: 5000,
//     position: "bottom-right",
//     icon: <Check style={{ width: "16px" }} />,
//     style: { borderColor: "rgba(46, 125, 50,.3)", color: "rgb(46, 125, 50)" },
//     className: "sonner-toast sonner-toast-success",
//   })
// }

// export const errorAlert = (message: string) => {
//   toast(message, {
//     description: "Something went wrong.",
//     action: {
//       label: "Close",
//       onClick: () => console.log("Retrying"),
//     },
//     duration: 5000,
//     position: "bottom-right",
//     icon: <X style={{ width: "16px" }} />,
//     style: { borderColor: "rgba(211, 47, 47,.3)", color: "rgb(211, 47, 47)" },
//     className: "sonner-toast sonner-toast-error",
//   })
// }

// export const warningAlert = (message: string) => {
//   toast(message, {
//     description: "Something went wrong.",
//     action: {
//       label: "Close",
//       onClick: () => console.log("Retrying"),
//     },
//     duration: 5000,
//     position: "bottom-right",
//     icon: <AlertTriangle style={{ width: "16px" }} />,
//     style: { borderColor: "rgb(237, 108, 2,.3)", color: "rgb(237, 108, 2)" },
//     className: "sonner-toast sonner-toast-error",
//   })
// }
