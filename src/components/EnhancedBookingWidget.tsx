import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import PreBookingForm from "./PreBookingForm";
import { CALENDAR_URL } from "./BookingWidget";

type EnhancedBookingWidgetProps = {
  trigger: React.ReactNode;
  title?: string;
  usePreForm?: boolean; // Toggle to enable/disable pre-booking form
};

const EnhancedBookingWidget = ({ 
  trigger, 
  title = "Book an Introduction call",
  usePreForm = false 
}: EnhancedBookingWidgetProps) => {
  const [open, setOpen] = useState(false);
  const [showCalendar, setShowCalendar] = useState(!usePreForm);
  const [formData, setFormData] = useState<any>(null);

  const handleFormComplete = (data: any) => {
    setFormData(data);
    setShowCalendar(true);
    
    // Optional: Send form data to your backend or email
    console.log("Pre-booking form data:", data);
  };

  const handleDialogClose = (isOpen: boolean) => {
    setOpen(isOpen);
    if (!isOpen) {
      // Reset state when dialog closes
      setShowCalendar(!usePreForm);
      setFormData(null);
    }
  };

  // Use the plain calendar URL - Google Calendar appointment links don't accept URL parameters
  const getCalendarUrl = () => {
    return CALENDAR_URL;
  };

  return (
    <Dialog open={open} onOpenChange={handleDialogClose}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="w-[95vw] max-w-4xl h-[90vh] max-h-[800px] p-0 overflow-hidden">
        <DialogHeader className="px-3 sm:px-6 pt-3 sm:pt-6 flex-shrink-0">
          <DialogTitle className="text-left text-lg sm:text-xl">
            {showCalendar ? title : "Tell us about your business"}
          </DialogTitle>
        </DialogHeader>
        
        <div className="px-3 sm:px-6 pb-3 sm:pb-6 flex-1 overflow-y-auto">
          {!showCalendar ? (
            <PreBookingForm onComplete={handleFormComplete} />
          ) : (
            <>
              {formData && (
                <div className="mb-4 p-4 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground mb-2">
                    Great! We have your information. Now pick a time that works for you:
                  </p>
                  <p className="text-sm font-medium">
                    {formData.businessName} - {formData.industry}
                  </p>
                </div>
              )}
              
              <div className="rounded-xl border border-border overflow-hidden">
                <iframe
                  src={getCalendarUrl()}
                  className="w-full h-[60vh] sm:h-[65vh] md:h-[70vh] min-h-[400px] bg-background"
                  title="Booking Calendar"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              
              <div className="flex justify-between items-center mt-3">
                {usePreForm && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowCalendar(false)}
                  >
                    ← Back to form
                  </Button>
                )}
                <a 
                  href={getCalendarUrl()} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-sm underline text-primary ml-auto"
                >
                  Open in new tab
                </a>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export { EnhancedBookingWidget };
