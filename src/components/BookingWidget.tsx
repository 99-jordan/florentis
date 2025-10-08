import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const CALENDAR_URL = "https://calendar.app.google/5w3gyiSNuGUd2q6R6";

type BookingWidgetProps = {
  trigger: React.ReactNode;
  title?: string;
};

const BookingWidget = ({ trigger, title = "Book a time" }: BookingWidgetProps) => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="w-[95vw] max-w-4xl h-[90vh] max-h-[800px] p-0 overflow-hidden">
        <DialogHeader className="px-3 sm:px-6 pt-3 sm:pt-6 flex-shrink-0">
          <DialogTitle className="text-left text-lg sm:text-xl">{title}</DialogTitle>
        </DialogHeader>
        <div className="px-3 sm:px-6 pb-3 sm:pb-4 flex-1 overflow-y-auto">
          <div className="rounded-xl border border-border overflow-hidden">
            <iframe
              src={CALENDAR_URL}
              className="w-full h-[60vh] sm:h-[65vh] md:h-[70vh] min-h-[400px] bg-background"
              title="Booking"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="text-right mt-3">
            <a href={CALENDAR_URL} target="_blank" rel="noopener noreferrer" className="text-sm underline text-primary">
              Open in a new tab
            </a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export { BookingWidget, CALENDAR_URL };


