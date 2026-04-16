import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function PageNotFound() {
    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-6">
            <div className="text-center">
                <h1 className="font-heading font-extrabold text-8xl text-muted-foreground/20">404</h1>
                <h2 className="font-heading font-bold text-xl text-foreground mt-2">Page Not Found</h2>
                <p className="font-mono text-sm text-muted-foreground mt-2">The page you're looking for doesn't exist.</p>
                <Button asChild variant="outline" className="mt-6 font-mono text-sm">
                    <Link to="/"><ArrowLeft className="w-4 h-4 mr-2" /> Back to Home</Link>
                </Button>
            </div>
        </div>
    );
}