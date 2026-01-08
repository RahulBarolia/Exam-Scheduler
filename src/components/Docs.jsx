import React from "react";
import { FileText, Calendar, CheckCircle, AlertTriangle } from "lucide-react";

const Docs = () => {
  return (
    <div className="w-full flex gap-2">
      <div className="w-4xl max-w-4xl max-h-[90vh] p-6 bg-white text-gray-800 rounded-lg shadow-md overflow-auto no-scrollbar">
        <h1 className="flex items-center text-2xl bg-gradient-to-r from-pink-400 to-orange-500 bg-clip-text text-transparent font-bold mb-4">
          <FileText size={28} className="mr-2 text-pink-400" />
          Supported Exam Dates Format
        </h1>

        <ol className="list-decimal pl-6 space-y-3">
          <li className="flex flex-col">
            <div className="flex items-center mb-1">
              <CheckCircle size={16} className="text-green-500 mr-2" />
              <b>Single full date</b>
            </div>
            <div className="pl-6 text-gray-700">03.01.2026</div>
          </li>

          <li className="flex flex-col">
            <div className="flex items-center mb-1">
              <CheckCircle size={16} className="text-green-500 mr-2" />
              <b>Multiple full dates (&)</b>
            </div>
            <div className="pl-6 text-gray-700">03.01.2026 & 05.01.2026</div>
          </li>

          <li className="flex flex-col">
            <div className="flex items-center mb-1">
              <CheckCircle size={16} className="text-green-500 mr-2" />
              <b>Standalone days (same month/year)</b>
            </div>
            <div className="pl-6 text-gray-700">05,07.01.2026</div>
          </li>

          <li className="flex flex-col">
            <div className="flex items-center mb-1">
              <CheckCircle size={16} className="text-green-500 mr-2" />
              <b>
                Day range using{" "}
                <span style={{ textTransform: "none" }}>"to"</span>
              </b>
            </div>
            <div className="pl-6 text-gray-700">
              02 <span style={{ textTransform: "none" }}>to</span> 07.01.2026
            </div>
          </li>

          <li className="flex flex-col">
            <div className="flex items-center mb-1">
              <CheckCircle size={16} className="text-green-500 mr-2" />
              <b>Day range using "-"</b>
            </div>
            <div className="pl-6 text-gray-700">10-12.01.2026</div>
          </li>

          <li className="flex flex-col">
            <div className="flex items-center mb-1">
              <CheckCircle size={16} className="text-green-500 mr-2" />
              <b>Multiple groups (&)</b>
            </div>
            <div className="pl-6 text-gray-700">
              29,31.01.2026 & 02,05.02.2026
            </div>
          </li>

          <li className="flex flex-col">
            <div className="flex items-center mb-1">
              <CheckCircle size={16} className="text-green-500 mr-2" />
              <b>Multiple standalone days</b>
            </div>
            <div className="pl-6 text-gray-700">10,12.01.2026</div>
          </li>

          <li className="flex flex-col">
            <div className="flex items-center mb-1">
              <CheckCircle size={16} className="text-green-500 mr-2" />
              <b>Mixed formats</b>
            </div>
            <div className="pl-6 text-gray-700">
              05 <span style={{ textTransform: "none" }}>to</span>{" "}
              07,09,11.01.2026
            </div>
          </li>

          <li className="flex flex-col">
            <div className="flex items-center mb-1">
              <CheckCircle size={16} className="text-green-500 mr-2" />
              <b>Ranges + full dates</b>
            </div>
            <div className="pl-6 text-gray-700">
              02 <span style={{ textTransform: "none" }}>to</span> 04.01.2026 &
              05,07.01.2026 & 09.01.2026
            </div>
          </li>

          <li className="flex flex-col">
            <div className="flex items-center mb-1">
              <CheckCircle size={16} className="text-green-500 mr-2" />
              <b>Combination of everything</b>
            </div>
            <div className="pl-6 text-gray-700">
              02 <span style={{ textTransform: "none" }}>to</span> 07.01.2026 &
              03.01.2026 & 05 & 07.01.2026 & 29,31.01.2026 & 01.02.2026
            </div>
          </li>
        </ol>

        <div className="flex mt-6 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded">
          <div className="mt-2">
            <AlertTriangle size={18} className="text-yellow-600 mr-2" />
          </div>
          <span className="text-gray-800">
            <b>Note:</b> Agar koi date format match nahi hota, system usko
            ignore karega (app crash nahi hoga).
          </span>
        </div>
      </div>

      <div className="max-w-3xl max-h-[90vh] p-6 bg-white text-gray-800 rounded-lg shadow-md overflow-auto no-scrollbar">
        <h1 className="flex items-center text-2xl bg-gradient-to-r from-pink-400 to-orange-500 bg-clip-text text-transparent font-bold mb-4">
          <FileText size={28} className="mr-2 text-pink-400" />
          Supported Exam Excel Format
        </h1>

        <ol className="list-decimal pl-6 space-y-3">
          <li className="flex flex-col">
            <div className="flex  mb-1">
              <div className="mt-1">
                <CheckCircle size={16} className="text-green-500 mr-2 " />
              </div>
              <div>
                <b style={{ textTransform: "none" }}>
                  Examination Body, examination body, Examination body,
                  examination Body{" "}
                </b>
              </div>
            </div>
          </li>

          <li className="flex flex-col">
            <div className="flex items-center mb-1">
              <CheckCircle size={16} className="text-green-500 mr-2" />
              <b style={{ textTransform: "none" }}>
                Exam Date, exam date, Exam date, exam Date{" "}
              </b>
            </div>
          </li>

          <li className="flex flex-col">
            <div className="flex mb-1">
              <div className="mt-1">
                <CheckCircle size={16} className="text-green-500 mr-2" />
              </div>
              <div>
                {" "}
                <b style={{ textTransform: "none" }}>
                  Total Candidates, total candidates, Total candidates,total
                  Candidates{" "}
                </b>
              </div>
            </div>
          </li>

          <li className="flex flex-col">
            <div className="flex  mb-1">
              <div className="mt-1">
                {" "}
                <CheckCircle size={16} className="text-green-500 mr-2" />
              </div>
              <div>
                <b style={{ textTransform: "none" }}>
                  Sale Order, sale order, Sale Order No., sale order no., Sale
                  Order No{" "}
                </b>
              </div>
            </div>
          </li>

          <li className="flex flex-col">
            <div className="flex items-center mb-1">
              <CheckCircle size={16} className="text-green-500 mr-2" />
              <b style={{ textTransform: "none" }}>
                No. Of Shifts, No Of Shifts, no. of shifts, no of shifts{" "}
              </b>
            </div>
          </li>

          <li className="flex flex-col">
            <div className="flex mb-1">
              <div className="mt-1">
                <CheckCircle size={16} className="text-green-500 mr-2" />
              </div>
              <div>
                <b style={{ textTransform: "none" }}>
                  {" "}
                  Person Responsible, personresponsible, Person responsible,
                  person Responsible{" "}
                </b>
              </div>
            </div>
          </li>
        </ol>

        <div className="flex mt-6 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded">
          <div className="mt-2">
            <AlertTriangle size={18} className="text-yellow-600 mr-2" />
          </div>
          <span className="text-gray-800">
            <b>Note:</b> Agar koi format match nahi hota, system usko ignore
            karega (app crash nahi hoga).
          </span>
        </div>
      </div>
    </div>
  );
};

export default Docs;
