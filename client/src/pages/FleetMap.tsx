import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { useEffect } from "react";
import { toast } from "sonner";
import { getLoginUrl } from "@/const";

export default function FleetMap() {
  const { isAuthenticated, loading } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      setLocation("/");
      toast.error("Please log in to view the fleet map");
    }
  }, [isAuthenticated, loading, setLocation]);

  if (loading) {
    return (
      <div className="w-full py-32 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full"></div>
          </div>
          <p className="mt-4 text-muted-foreground">Loading map...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="w-full py-32 flex items-center justify-center">
        <div className="text-center max-w-md">
          <h2 className="text-3xl font-900 mb-4">Authentication Required</h2>
          <p className="text-muted-foreground mb-6">
            Please log in to view the fleet map and real-time truck locations.
          </p>
          <a href={getLoginUrl()}>
            <button className="bg-primary text-primary-foreground font-700 px-8 py-3">
              Log In Now
            </button>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="py-20 md:py-28 bg-secondary border-b border-muted">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-primary"></div>
              <span className="text-sm font-700 tracking-tight text-primary uppercase">
                Real-Time Tracking
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-900 leading-tight tracking-tight">
              Fleet Coverage Map
            </h1>
            <p className="text-xl text-muted-foreground">
              View our trucks and coverage across all 50 states in real-time
            </p>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-24 md:py-32 bg-background border-b border-muted">
        <div className="container mx-auto px-4 md:px-8">
          <div className="space-y-8">
            <div className="w-full h-96 md:h-screen bg-muted border-2 border-muted flex items-center justify-center">
              <div className="text-center">
                <p className="text-muted-foreground font-600 mb-2">Interactive Fleet Map</p>
                <p className="text-sm text-muted-foreground">
                  Real-time GPS tracking coming soon
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-secondary p-6 border-l-4 border-primary">
                <p className="text-3xl font-900 text-primary mb-2">30+</p>
                <p className="text-sm font-700 text-muted-foreground tracking-tight">
                  Active Trucks
                </p>
              </div>
              <div className="bg-secondary p-6 border-l-4 border-primary">
                <p className="text-3xl font-900 text-primary mb-2">50</p>
                <p className="text-sm font-700 text-muted-foreground tracking-tight">
                  States Covered
                </p>
              </div>
              <div className="bg-secondary p-6 border-l-4 border-primary">
                <p className="text-3xl font-900 text-primary mb-2">24/7</p>
                <p className="text-sm font-700 text-muted-foreground tracking-tight">
                  Real-Time Tracking
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-24 md:py-32 bg-secondary">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-900 leading-tight tracking-tight">
                Coverage Details
              </h2>
              <p className="text-lg text-muted-foreground">
                Our fleet is strategically positioned across the United States to provide fast and reliable service
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-background p-8 border-l-4 border-primary">
                <h3 className="text-xl font-700 mb-4 tracking-tight">Service Areas</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="text-primary font-700">✓</span> All 50 states
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary font-700">✓</span> Major metropolitan areas
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary font-700">✓</span> Interstate highways
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary font-700">✓</span> Port facilities
                  </li>
                </ul>
              </div>

              <div className="bg-background p-8 border-l-4 border-primary">
                <h3 className="text-xl font-700 mb-4 tracking-tight">Real-Time Features</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="text-primary font-700">✓</span> Live GPS tracking
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary font-700">✓</span> ETA updates
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary font-700">✓</span> Status notifications
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary font-700">✓</span> Route optimization
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
