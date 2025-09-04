import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLocation } from "wouter";

export default function Confirmation() {
  const [, setLocation] = useLocation();

  return (
    <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-16" data-testid="confirmation-page">
      <Card>
        <CardContent className="p-6 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="text-green-600 w-8 h-8" />
          </div>
          <h1 className="text-xl font-semibold text-foreground mb-2" data-testid="heading-confirmation">Booking Confirmed!</h1>
          <p className="text-muted-foreground mb-6" data-testid="text-confirmation-message">
            Your appointment has been successfully booked. You will receive a confirmation message shortly.
          </p>
          
          <div className="bg-accent/50 rounded-lg p-4 mb-6 text-left" data-testid="booking-details">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Reference:</span>
                <span className="text-foreground font-mono" data-testid="text-reference">#HS2024001</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Provider:</span>
                <span className="text-foreground" data-testid="text-confirmation-provider">Maria Santos</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Service:</span>
                <span className="text-foreground" data-testid="text-confirmation-service">Hair Cut & Style</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Date & Time:</span>
                <span className="text-foreground" data-testid="text-confirmation-datetime">Dec 3, 1:30 PM</span>
              </div>
            </div>
          </div>
          
          <Button onClick={() => setLocation("/")} className="w-full" data-testid="button-done">
            Done
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
