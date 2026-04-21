import OTPClient from "./otpclient";

type OTPPageProps = {
  searchParams: Promise<{ email?: string }>;
};

export default async function OTPPage({ searchParams }: OTPPageProps) {
  const params = await searchParams;
  const email = params?.email || "";

  return <OTPClient email={email} />;
} 


