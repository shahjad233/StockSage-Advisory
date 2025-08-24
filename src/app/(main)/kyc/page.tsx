// src/app/(main)/kyc/page.tsx
"use client";

import { useState, useEffect, useRef } from 'react';
import SectionWrapper from '@/components/SectionWrapper';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Camera, UserCheck, AlertTriangle } from 'lucide-react';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

export default function KYCPage() {
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);

  useEffect(() => {
    const getCameraPermission = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        console.error('Camera API not supported');
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Not Supported',
          description: 'Your browser does not support camera access.',
        });
        return;
      }
      
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use this feature.',
        });
      }
    };

    getCameraPermission();
    
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    }
  }, [toast]);

  const handleCapture = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/png');
        setCapturedImage(dataUrl);
      }
    }
  };

  const handleRetake = () => {
    setCapturedImage(null);
  }

  const handleSubmit = () => {
    console.log("Submitting image for KYC:", capturedImage);
    toast({
        title: "KYC Submitted",
        description: "Your photo has been submitted for verification.",
    });
    setCapturedImage(null);
  }

  return (
    <>
      <SectionWrapper className="bg-primary text-primary-foreground">
        <div className="container text-center">
            <h1 className="font-headline text-4xl md:text-5xl font-bold">KYC Verification</h1>
            <p className="mt-4 text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto">
                Please capture a live photo for identity verification.
            </p>
        </div>
      </SectionWrapper>
      <SectionWrapper>
        <Card className="max-w-2xl mx-auto shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center">
              <UserCheck className="mr-2 h-6 w-6 text-primary" /> Live Photo Capture
            </CardTitle>
            <CardDescription>
              Position your face in the center of the frame and capture the photo.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {hasCameraPermission === false && (
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Camera Access Required</AlertTitle>
                <AlertDescription>
                  Please allow camera access in your browser to use this feature. You might need to refresh the page after granting permissions.
                </AlertDescription>
              </Alert>
            )}
            
            <div className="border rounded-lg overflow-hidden bg-muted">
                {capturedImage ? (
                    <img src={capturedImage} alt="Captured KYC photo" className="w-full h-auto" />
                ) : (
                    <video ref={videoRef} className="w-full aspect-video rounded-md" autoPlay muted playsInline />
                )}
            </div>

            {capturedImage ? (
                <div className="flex gap-4">
                    <Button onClick={handleRetake} variant="outline" className="w-full">Retake Photo</Button>
                    <Button onClick={handleSubmit} className="w-full">Submit for Verification</Button>
                </div>
            ) : (
                <Button onClick={handleCapture} disabled={!hasCameraPermission} className="w-full">
                    <Camera className="mr-2 h-5 w-5" /> Capture Photo
                </Button>
            )}

          </CardContent>
        </Card>
      </SectionWrapper>
    </>
  );
}
