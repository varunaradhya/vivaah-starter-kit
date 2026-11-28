'use client';
import { useUser } from '@/hooks/useUser';
import InvitationForm from '@/components/InvitationForm';

export default function CreateInvitationPage() {
  const { user, loading } = useUser();

  if (loading) return <p>Loading...</p>;

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-center">
          You need to <a href="/login" className="text-primary underline">sign in</a> to create an invitation.
        </p>
      </div>
    );
  }

  return <InvitationForm />;
}
