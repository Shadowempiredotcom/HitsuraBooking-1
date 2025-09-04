import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface ServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (service: any) => void;
}

export default function ServiceModal({ isOpen, onClose, onSubmit }: ServiceModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    duration: "",
    price: "",
    description: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({ name: "", duration: "", price: "", description: "" });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" data-testid="service-modal">
      <div className="bg-card rounded-lg w-full max-w-md border border-border">
        <div className="p-6 border-b border-border">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-foreground">Add New Service</h3>
            <button onClick={onClose} className="text-muted-foreground hover:text-foreground" data-testid="button-close-modal">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4" data-testid="form-add-service">
            <div>
              <Label htmlFor="service-name" className="text-sm font-medium text-foreground mb-2">Service Name</Label>
              <Input
                id="service-name"
                type="text"
                placeholder="e.g., Hair Cut & Style"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                data-testid="input-service-name"
              />
            </div>
            <div>
              <Label htmlFor="service-duration" className="text-sm font-medium text-foreground mb-2">Duration (minutes)</Label>
              <Input
                id="service-duration"
                type="number"
                placeholder="45"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                required
                data-testid="input-service-duration"
              />
            </div>
            <div>
              <Label htmlFor="service-price" className="text-sm font-medium text-foreground mb-2">Price (₱)</Label>
              <Input
                id="service-price"
                type="number"
                placeholder="350"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                required
                data-testid="input-service-price"
              />
            </div>
            <div>
              <Label htmlFor="service-description" className="text-sm font-medium text-foreground mb-2">Description (Optional)</Label>
              <Textarea
                id="service-description"
                placeholder="Brief description of the service..."
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                data-testid="textarea-service-description"
              />
            </div>
            <div className="flex space-x-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="flex-1"
                data-testid="button-cancel-service"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1"
                data-testid="button-submit-service"
              >
                Add Service
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
