"use client";

const Footer: React.FC = () => {
  return (
    <div className="container max-w-full">
      <nav className="w-full bg-gray-200 border-t border-b border-gray-200">
        <ul className="flex flex-wrap justify-start items-center gap-6 py-3 ml-5">
          <li>
            <a href="#" className="text-gray-700 hover:text-blue-600 font-bold">
              Topic 1
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-700 hover:text-blue-600 font-bold">
              Topic 2
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-700 hover:text-blue-600 font-bold">
              Topic 3
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-700 hover:text-blue-600 font-bold">
              Topic 4
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-700 hover:text-blue-600 font-bold">
              Topic 5
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-700 hover:text-blue-600 font-bold">
              Topic 6
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-700 hover:text-blue-600 font-bold">
              Topic 7
            </a>
          </li>
        </ul>
      </nav>
      <footer className="bg-gray-100 dark:bg-gray-900 w-full">
        <div>
          <div className="grid grid-cols-2 gap-8 px-4 py-6 lg:py-8 md:grid-cols-5">
            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">
                Company
              </h2>
              <ul className="text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-4">
                  <a href="#" className="hover:underline">
                    About
                  </a>
                </li>
                <li className="mb-4">
                  <a href="#" className="hover:underline">
                    Careers
                  </a>
                </li>
                <li className="mb-4">
                  <a href="#" className="hover:underline">
                    Brand Center
                  </a>
                </li>
                <li className="mb-4">
                  <a href="#" className="hover:underline">
                    Blog
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">
                Help Center
              </h2>
              <ul className="text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-4">
                  <a href="#" className="hover:underline">
                    Discord Server
                  </a>
                </li>
                <li className="mb-4">
                  <a href="#" className="hover:underline">
                    Twitter
                  </a>
                </li>
                <li className="mb-4">
                  <a href="#" className="hover:underline">
                    Facebook
                  </a>
                </li>
                <li className="mb-4">
                  <a href="#" className="hover:underline">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">
                Legal
              </h2>
              <ul className="text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-4">
                  <a href="#" className="hover:underline">
                    Privacy Policy
                  </a>
                </li>
                <li className="mb-4">
                  <a href="#" className="hover:underline">
                    Licensing
                  </a>
                </li>
                <li className="mb-4">
                  <a href="#" className="hover:underline">
                    Terms &amp; Conditions
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">
                Download
              </h2>
              <ul className="text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-4">
                  <a href="#" className="hover:underline">
                    iOS
                  </a>
                </li>
                <li className="mb-4">
                  <a href="#" className="hover:underline">
                    Android
                  </a>
                </li>
                <li className="mb-4">
                  <a href="#" className="hover:underline">
                    Windows
                  </a>
                </li>
                <li className="mb-4">
                  <a href="#" className="hover:underline">
                    MacOS
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">
                Resources
              </h2>
              <ul className="text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-4">
                  <a href="#" className="hover:underline">
                    Docs
                  </a>
                </li>
                <li className="mb-4">
                  <a href="#" className="hover:underline">
                    API
                  </a>
                </li>
                <li className="mb-4">
                  <a href="#" className="hover:underline">
                    Community
                  </a>
                </li>
                <li className="mb-4">
                  <a href="#" className="hover:underline">
                    Partners
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="w-full px-4 py-6 bg-gray-100 dark:bg-gray-900 border-t-2 border-gray-200">
            <ul className="grid grid-cols-5 gap-0 text-center">
              <li>
                <a
                  href="#"
                  className="text-gray-700 hover:text-blue-600 font-medium"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-700 hover:text-blue-600 font-medium"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-700 hover:text-blue-600 font-medium"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-700 hover:text-blue-600 font-medium"
                >
                  Support
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-700 hover:text-blue-600 font-medium"
                >
                  Sitemap
                </a>
              </li>
            </ul>
            <div className="w-full text-center">
              <a
                href="#"
                className="text-gray-700 hover:text-blue-600 font-medium"
              >
                Giấy phép
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
