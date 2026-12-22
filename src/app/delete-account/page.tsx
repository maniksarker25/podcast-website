import { Eyebrow } from "@/components/shared/section";
import { DeleteAccountForm } from "@/components/support/delete-account-form";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Delete your account",
  description: "Permanently delete your Preach Radio account and your data, from the app or from this page.",
  path: "/delete-account",
});

const deleted = [
  "Your profile: name, email, phone, address, date of birth, gender and photos",
  "Your comments, playlists, favorites, likes and listening history",
  "Your notifications, devices registered for push and support messages",
  "For creators: all uploaded content, clips, series and covers",
];

export default function DeleteAccountPage() {
  return (
    <>
      <section className="border-b border-border bg-surface">
        <div className="container-page pt-16 pb-14 text-center sm:pt-20">
          <div className="flex justify-center">
            <Eyebrow>Account</Eyebrow>
          </div>
          <h1 className="mx-auto mt-5 max-w-3xl font-heading text-5xl leading-[0.95] font-bold tracking-tight text-balance sm:text-6xl">
            Delete your Preach Radio account
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Enter the email and current password of your account. Deletion happens right away and can&apos;t be undone.
          </p>
        </div>
      </section>

      <div className="container-page grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div className="space-y-8 text-sm leading-relaxed">
          <div>
            <h2 className="font-heading text-2xl font-semibold">In the app</h2>
            <p className="mt-2 text-muted-foreground">
              Open Preach Radio → <strong className="text-foreground">Profile</strong> → <strong className="text-foreground">Settings</strong> →{" "}
              <strong className="text-foreground">Delete Account</strong>, then confirm with your password.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-2xl font-semibold">What is deleted</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground marker:text-primary">
              {deleted.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-3 text-muted-foreground">
              Everything is removed at once. Purchases made through the App Store or Google Play are handled by Apple or Google; cancel any subscription in your store
              account.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-2xl font-semibold">Can&apos;t sign in?</h2>
            <p className="mt-2 text-muted-foreground">
              Email{" "}
              <a href={`mailto:${siteConfig.contact.privacyEmail}?subject=Delete%20my%20account`} className="font-medium text-foreground underline underline-offset-4">
                {siteConfig.contact.privacyEmail}
              </a>{" "}
              from the address on your account and we&apos;ll delete it within 30 days.
            </p>
          </div>
        </div>
        <DeleteAccountForm />
      </div>
    </>
  );
}
