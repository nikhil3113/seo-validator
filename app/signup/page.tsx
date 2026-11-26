"use client";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import GmailButton from "@/components/GmailButton";
import Link from "next/link";

export default function Signup() {
  return (
    <div className=" flex justify-center items-center mt-56">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-center">
            Sign up
          </CardTitle>
          <CardDescription className="text-center">
            Sign-up with your google account
          </CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center">
          <GmailButton text="Sign up with Google" />
        </CardContent>
        <CardFooter className="flex justify-center">
            Already have an account? <Link href="/signin" className="ml-2 underline underline-offset-1 text-primary"> Signin</Link>
        </CardFooter>
      </Card>
    </div>
  );
}