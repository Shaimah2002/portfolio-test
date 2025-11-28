import ContactForm from '@/components/contact-form';

export default function ContactPage() {
  return (
    <div className="py-16 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Get in Touch</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Have a project in mind or just want to say hello? I&apos;d love to hear from you.
        </p>
      </div>
      <div className="max-w-xl mx-auto mt-12">
        <ContactForm />
      </div>
    </div>
  );
}
