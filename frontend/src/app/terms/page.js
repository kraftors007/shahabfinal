export const metadata = {
  title: "Terms of Service | SalentoMe",
};

import SearchCapsule from "@/components/Layout/SearchCapsule";

export default function TermsPage() {
  return (
    <>
      {/* Search section below the fixed header */}
     <div className="mt-[10] flex justify-center fixed top-0 left-0 right-0 z-50 bg-white  search-wrapper">
            <SearchCapsule/>
          </div>

      <main className="px-4 md:px-8 sm:px-6 pb-24 mt-40 md:mt-80 sm:mt-40 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-4 text-[28px] md:text-[30px]">Terms of Service</h1>
      <p className="text-lg text-gray-600 mb-6 md:text-[18px] text-[15px]">
        Welcome to SalentoMe. By accessing or using our website, you agree to be bound by these Terms of Service.
      </p>

      <section className="space-y-5 text-gray-700 leading-6">
        <div>
          <h2 className="font-semibold text-lg mb-1">1. Acceptance of Terms</h2>
          <p className="md:text-[18px] text-[15px] mb-1 ">
           By accessing or using SalentoMe, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-lg mb-1">2. Use License</h2>
          <p className="md:text-[18px] text-[15px] mb-1">
            Permission is granted to temporarily access the materials on SalentoMe&#39;s website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-lg mb-1">3. Disclaimer</h2>
          <p className="md:text-[18px] text-[15px] text-lg mb-1">
            The materials on SalentoMe&#39;s website are provided on an &#39;as is&#39; basis. SalentoMe makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.


          </p>
        </div>

        <div>
          <h2 className="font-semibold text-lg mb-1">4. Limitations</h2>
          <p className="md:text-[18px] text-[15px] mb-1">
            In no event shall SalentoMe or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on SalentoMe&#39;s website.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-lg mb-1">5. Accuracy of Materials</h2>
          <p className="md:text-[18px] text-[15px] text-lg mb-1">
            The materials appearing on SalentoMe&#39;s website could include technical, typographical, or photographic errors. SalentoMe does not warrant that any of the materials on its website are accurate, complete or current.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-lg mb-1">6. Links</h2>
          <p className="md:text-[18px] text-[15px] text-lg mb-1">
SalentoMe has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by SalentoMe of the site. Use of any such linked website is at the user&#39;s own risk.

          </p>
        </div>

        <div>
          <h2 className="font-semibold text-lg mb-1">7. Modifications</h2>
          <p className="md:text-[18px] text-[15px] text-lg mb-1">
SalentoMe may revise these terms of service for its website at any time without notice. By using this website you are agreeing to be bound by the then current version of these terms of service.          </p>
        </div>

        <div>
          <h2 className="font-semibold text-lg mb-1">8. Governing Law</h2>
          <p className="md:text-[18px] text-[15px] text-lg mb-1">
These terms and conditions are governed by and construed in accordance with the laws of Italy and you irrevocably submit to the exclusive jurisdiction of the courts in that location.          </p>
        </div>
      </section>
    </main>
    </>
  );
}


