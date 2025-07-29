import React from "react";

const Section3 = () => {
  return (
    <section id="packages" className="pt-18 bg-[#E4DFDC]">
      <div className="text-center mb-10">
        <h2 className="font-cormorant cutom-taille-2">
          PROPERTY MANAGEMENT PACKAGES
        </h2>
      </div>
      <div className="flex flex-col md:flex-row justify-center items-stretch gap-8 px-4 md:px-8">
        <div className="w-full md:w-1/2 bg-white shadow-lg  overflow-hidden">
          <div className="font-cormorant bg-[#281506] py-3 text-left px-5 ">
            <h1 className="cutom-taille-5">BASIC PACKAGE</h1>
            <h2 className="cutom-taille-7">
              5% Of Annual Rent. Minimum Fee AED 5,000 + 5% VAT
            </h2>
          </div>
          <div className="p-5">
            <h3 className="font-cormorant cutom-taille-8 mb-4 ">
              Package Includes:
            </h3>
            <ul className="list-disc list-inside font-mulish cutom-taille-3  text-black mb-6 space-y-2 text-left">
              <li>Personal Property Manager</li>
              <li>Marketing of Property</li>
              <li>Finding Tenant</li>
              <li>Key Holding Service</li>
              <li>Deposit Hold and Release upon Approval</li>
              <li>DEWA Connection Assistance</li>
              <li>EJARI Registration</li>
              <li>Key Handover and Tenant Move-in</li>
              <li>Banking Rent Cheques into the Owner’s Account</li>
              <li>Mid-Tenancy Inspection</li>
              <li>
                Renewal of Tenancy Contract Including Checking RERA Calculator
                for Rent Increase
              </li>
              <li>Re-Market when the Property Becomes Vacant</li>
            </ul>
            <button className=" mt-6 font-mulish cutom-taille-4 bg-white border-2 border-black text-black px-6 py-4 mb-8 hover:bg-[#281506]  hover:text-white transition duration-200">
              FIND OUT MORE
            </button>
          </div>
        </div>
        <div className="w-full md:w-1/2 bg-white shadow-lg overflow-hidden">
          <div className="font-cormorant bg-[#281506] py-3 text-left px-5">
            <h1 className="cutom-taille-5">PREMIUM PACKAGE</h1>
            <h2 className="cutom-taille-7">
              7% Of Annual Rent. Minimum Fee AED 7,000 + 5% VAT
            </h2>
          </div>
          <div className="p-5">
            <h3 className="font-cormorant cutom-taille-8 mb-4 ">
              Includes Basic Package Plus:
            </h3>
            <ul className="list-disc list-inside font-mulish cutom-taille-3  text-black mb-6 space-y-2 text-left">
              <li>
                Snag Reporting for Off-Plan Properties Directly with the
                Developer
              </li>
              <li>Tenant Management</li>
              <li>Maintenance Management (Maintenance Costs not Included)</li>
              <li>
                Coordinating with Facility Management Teams in
                Buildings/Communities
              </li>
              <li>Close DEWA Account</li>
              <li>Register/Cancel Ejari</li>
              <li>Manage Security Deposit Reimbursement</li>
              <li>Legal Guidance and Drafting Legal Notices</li>
              <li>
                Payments to Third-Party Vendors (Mollak - Service Charges Etc)
              </li>
              <li>Checking on the Property Every Two Weeks Whilst Vacant</li>
              <li>
                Detailed Property Inspections with Photographs (Pre-Inspection,
                Move-In, Move-Out and Mid-Tenancy)
              </li>
            </ul>
            <button className=" font-mulish cutom-taille-4 bg-white border-2 border-black text-black px-6 py-4 mb-8 hover:bg-[#281506]  hover:text-white transition duration-200">
              FIND OUT MORE
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section3;
