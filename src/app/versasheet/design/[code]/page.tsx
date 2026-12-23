import { permanentRedirect } from 'next/navigation';

type Props = {
  params: Promise<{ code: string }>;
};

export default async function VersasheetDesignRedirectPage({ params }: Props) {
  const { code } = await params;
  permanentRedirect(`/wall-panels/versasheet/design/${code.toLowerCase()}`);
}
