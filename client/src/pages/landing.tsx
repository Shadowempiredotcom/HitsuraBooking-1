import { useState } from "react";
import { useLocation } from "wouter";
import Logo from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Bus, CalendarCheck } from "lucide-react";

export default function Landing() {
  const [, setLocation] = useLocation();
  const [providerForm, setProviderForm] = useState({ email: "", password: "" });
  const [clientCode, setClientCode] = useState("");

  const handleProviderLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login - redirect to dashboard
    setLocation("/dashboard");
  };

  const handleClientAccess = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock client access - redirect to booking page
    setLocation("/booking/maria-santos");
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/20 min-h-screen" data-testid="landing-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20">
        <div className="text-center">
          <div className="mb-8">
            <Logo size="lg" className="mx-auto mb-4" />
            <h1 className="text-4xl sm:text-6xl font-bold text-foreground mb-6" data-testid="heading-welcome">
              Welcome to <span className="text-primary">Hitsura</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12" data-testid="text-subtitle">
              Simplify your service booking experience. Connect with providers and manage appointments effortlessly.
            </p>
          </div>
          
          {/* Login/Signup Cards */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Provider Login */}
            <Card data-testid="card-provider-login">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Bus className="text-primary text-xl" />
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground mb-2">Service Provider</h3>
                  <p className="text-muted-foreground">Manage your services and bookings</p>
                </div>
                
                <form onSubmit={handleProviderLogin} className="space-y-4" data-testid="form-provider-login">
                  <div>
                    <Label htmlFor="provider-email" className="block text-sm font-medium text-foreground mb-2">Email</Label>
                    <Input
                      id="provider-email"
                      type="email"
                      placeholder="provider@example.com"
                      value={providerForm.email}
                      onChange={(e) => setProviderForm({ ...providerForm, email: e.target.value })}
                      required
                      data-testid="input-provider-email"
                    />
                  </div>
                  <div>
                    <Label htmlFor="provider-password" className="block text-sm font-medium text-foreground mb-2">Password</Label>
                    <Input
                      id="provider-password"
                      type="password"
                      placeholder="••••••••"
                      value={providerForm.password}
                      onChange={(e) => setProviderForm({ ...providerForm, password: e.target.value })}
                      required
                      data-testid="input-provider-password"
                    />
                  </div>
                  <Button type="submit" className="w-full" data-testid="button-provider-signin">
                    Sign In as Provider
                  </Button>
                </form>
                
                <div className="mt-4 text-center">
                  <a href="#" className="text-sm text-primary hover:underline" data-testid="link-create-account">
                    Create Provider Account
                  </a>
                </div>
              </CardContent>
            </Card>
            
            {/* Client Access */}
            <Card data-testid="card-client-access">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <CalendarCheck className="text-secondary text-xl" />
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground mb-2">Book a Service</h3>
                  <p className="text-muted-foreground">Find and book appointments easily</p>
                </div>
                
                <form onSubmit={handleClientAccess} className="space-y-4" data-testid="form-client-access">
                  <div>
                    <Label htmlFor="client-code" className="block text-sm font-medium text-foreground mb-2">Provider URL or Code</Label>
                    <Input
                      id="client-code"
                      type="text"
                      placeholder="maria-santos or MS123"
                      value={clientCode}
                      onChange={(e) => setClientCode(e.target.value)}
                      required
                      data-testid="input-client-code"
                    />
                  </div>
                  <Button type="submit" variant="secondary" className="w-full" data-testid="button-find-provider">
                    Find Provider
                  </Button>
                </form>
                
                <div className="mt-6 pt-6 border-t border-border">
                  <p className="text-sm text-muted-foreground text-center mb-3">Popular Providers</p>
                  <div className="flex justify-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setLocation("/booking/maria-santos")}
                      data-testid="button-popular-maria"
                    >
                      Maria Santos
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setLocation("/booking/juan-cruz")}
                      data-testid="button-popular-juan"
                    >
                      Juan Cruz
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
