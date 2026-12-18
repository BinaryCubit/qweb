
import PartnerHero from "@/components/partners/PartnerHero";
import PartnerBenefits from "@/components/partners/PartnerBenefits";
import PartnerRegistrationForm from "@/components/partners/PartnerRegistrationForm";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Become a Partner | Qubinaire",
  description:
    "Register your computer centre, coaching centre or training institute as a Qubinaire partner."
};

export default function BecomePartnerPage() {
  return (
    <>
    <Header/>
      <PartnerHero />
      <PartnerBenefits />
      {/* <PartnerRegistrationForm /> */}

      <section className="bg-white px-6 py-16 text-center">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-extrabold text-[#1E375A]">
            Let's Grow Together
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Submit your registration to express interest in
            joining the Qubinaire Partner Network. Our team
            will contact you regarding the next steps.
          </p>
        </div>
      </section>
      <Footer/>
    </>
  );
}
