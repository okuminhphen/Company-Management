"use client";

import Image from "next/image";

const DashboardPage = () => {
  return (
    <div className="container min-h-screen max-w-full flex flex-col">
      <div className="flex-1 p-0">
        <div className="flex h-full gap-6 mx-4 my-4">
          {/* Left content: 7/10 */}
          <div className="flex-1 basis-0 md:basis-8/10 bg-white">
            {/* Block 1 */}
            <div className="bg-white shadow mb-6 flex flex-col gap-0">
              <div className="font-bold bg-slate-500 text-white px-4 py-2 border border-slate-500">
                All Topics
              </div>
              <div className="text-gray-700 flex justify-between items-center gap-4 px-2 py-1 border border-slate-500">
                <span>Topic 1</span>
                <ul className="flex gap-4 text-gray-700 items-center pl-0 list-none m-0 mr-50">
                  <li>
                    <div>post</div>
                    <div>100</div>
                  </li>
                  <li>
                    <div>comment</div>
                    <div>100</div>
                  </li>
                  <li>
                    <Image
                      className="rounded-full mx-auto"
                      src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                      alt="image description"
                      width={50}
                      height={100}
                    />
                  </li>
                  <li>
                    <div>post 1</div>
                    <div>11/11/2011</div>
                  </li>
                </ul>
              </div>
              <div className="text-gray-700 flex justify-between items-center gap-4 px-2 py-1 border border-slate-500">
                <span>Topic 2</span>
                <ul className="flex gap-4 text-gray-700 items-center pl-0 list-none m-0 mr-50">
                  <li>
                    <div>post</div>
                    <div>100</div>
                  </li>
                  <li>
                    <div>comment</div>
                    <div>100</div>
                  </li>
                  <li>
                    <Image
                      className="rounded-full mx-auto"
                      src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                      alt="image description"
                      width={50}
                      height={100}
                    />
                  </li>
                  <li>
                    <div>post 1</div>
                    <div>11/11/2011</div>
                  </li>
                </ul>
              </div>
              <div className="text-gray-700 flex justify-between items-center gap-4 px-2 py-1 border border-slate-500">
                <span>Topic 3</span>
                <ul className="flex gap-4 text-gray-700 items-center pl-0 list-none m-0 mr-50">
                  <li>
                    <div>post</div>
                    <div>100</div>
                  </li>
                  <li>
                    <div>comment</div>
                    <div>100</div>
                  </li>
                  <li>
                    <Image
                      className="rounded-full mx-auto"
                      src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                      alt="image description"
                      width={50}
                      height={100}
                    />
                  </li>
                  <li>
                    <div>post 1</div>
                    <div>11/11/2011</div>
                  </li>
                </ul>
              </div>
              <div className="text-gray-700 flex justify-between items-center gap-4 px-2 py-1 border border-slate-500 rounded-b">
                <span>Topic 4</span>
                <ul className="flex gap-4 text-gray-700 items-center pl-0 list-none m-0 mr-50">
                  <li>
                    <div>post</div>
                    <div>100</div>
                  </li>
                  <li>
                    <div>comment</div>
                    <div>100</div>
                  </li>
                  <li>
                    <Image
                      className="rounded-full mx-auto"
                      src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                      alt="image description"
                      width={50}
                      height={100}
                    />
                  </li>
                  <li>
                    <div>post 1</div>
                    <div>11/11/2011</div>
                  </li>
                </ul>
              </div>
            </div>
            {/* Block 2 */}
            <div className="bg-white shadow mb-6 flex flex-col gap-0">
              <div className="flex justify-between font-bold bg-slate-500 text-white px-4 py-2 border border-slate-500">
                <span>Topic 1</span>
                <a href="#" className="text-blue-300 hover:underline">
                  Read more
                </a>
              </div>
              <div className="text-gray-700 flex justify-between items-center gap-4 px-2 py-1 border border-slate-500">
                <div className="font-medium text-gray-900">
                  <div>Post 1</div>
                  <div>Description post 1 .....</div>
                </div>
                <ul className="flex gap-4 text-gray-700 items-center pl-0 list-none m-0 mr-50">
                  <li>
                    <Image
                      className="rounded-full mx-auto"
                      src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                      alt="image description"
                      width={50}
                      height={100}
                    />
                  </li>
                  <li>
                    <div>comment</div>
                    <div>100</div>
                  </li>
                  <li>
                    <Image
                      className="rounded-full mx-auto"
                      src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                      alt="image description"
                      width={50}
                      height={100}
                    />
                  </li>
                  <li>
                    <div>post 1</div>
                    <div>11/11/2011</div>
                  </li>
                </ul>
              </div>
              <div className="text-gray-700 flex justify-between items-center gap-4 px-2 py-1 border border-slate-500">
                <div className="font-medium text-gray-900">
                  <div>Post 2</div>
                  <div>Description post 2 .....</div>
                </div>
                <ul className="flex gap-4 text-gray-700 items-center pl-0 list-none m-0 mr-50">
                  <li>
                    <Image
                      className="rounded-full mx-auto"
                      src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                      alt="image description"
                      width={50}
                      height={100}
                    />
                  </li>
                  <li>
                    <div>comment</div>
                    <div>100</div>
                  </li>
                  <li>
                    <Image
                      className="rounded-full mx-auto"
                      src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                      alt="image description"
                      width={50}
                      height={100}
                    />
                  </li>
                  <li>
                    <div>post 1</div>
                    <div>11/11/2011</div>
                  </li>
                </ul>
              </div>
              <div className="text-gray-700 flex justify-between items-center gap-4 px-2 py-1 border border-slate-500">
                <div className="font-medium text-gray-900">
                  <div>Post 3</div>
                  <div>Description post 3 .....</div>
                </div>
                <ul className="flex gap-4 text-gray-700 items-center pl-0 list-none m-0 mr-50">
                  <li>
                    <Image
                      className="rounded-full mx-auto"
                      src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                      alt="image description"
                      width={50}
                      height={100}
                    />
                  </li>
                  <li>
                    <div>comment</div>
                    <div>100</div>
                  </li>
                  <li>
                    <Image
                      className="rounded-full mx-auto"
                      src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                      alt="image description"
                      width={50}
                      height={100}
                    />
                  </li>
                  <li>
                    <div>post 1</div>
                    <div>11/11/2011</div>
                  </li>
                </ul>
              </div>
              <div className="text-gray-700 flex justify-between items-center gap-4 px-2 py-1 border border-slate-500 rounded-b">
                <div className="font-medium text-gray-900">
                  <div>Post 4</div>
                  <div>Description post 4 .....</div>
                </div>
                <ul className="flex gap-4 text-gray-700 items-center pl-0 list-none m-0 mr-50">
                  <li>
                    <Image
                      className="rounded-full mx-auto"
                      src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                      alt="image description"
                      width={50}
                      height={100}
                    />
                  </li>
                  <li>
                    <div>comment</div>
                    <div>100</div>
                  </li>
                  <li>
                    <Image
                      className="rounded-full mx-auto"
                      src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                      alt="image description"
                      width={50}
                      height={100}
                    />
                  </li>
                  <li>
                    <div>post 1</div>
                    <div>11/11/2011</div>
                  </li>
                </ul>
              </div>
              <div className="text-gray-700 flex justify-between items-center gap-4 px-2 py-1 border border-slate-500">
                <div className="font-medium text-gray-900">
                  <div>Post 5</div>
                  <div>Description post 5 .....</div>
                </div>
                <ul className="flex gap-4 text-gray-700 items-center pl-0 list-none m-0 mr-50">
                  <li>
                    <Image
                      className="rounded-full mx-auto"
                      src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                      alt="image description"
                      width={50}
                      height={100}
                    />
                  </li>
                  <li>
                    <div>comment</div>
                    <div>100</div>
                  </li>
                  <li>
                    <Image
                      className="rounded-full mx-auto"
                      src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                      alt="image description"
                      width={50}
                      height={100}
                    />
                  </li>
                  <li>
                    <div>post 1</div>
                    <div>11/11/2011</div>
                  </li>
                </ul>
              </div>
            </div>
            {/* Block 3 */}
            <div className="bg-white shadow mb-6 flex flex-col gap-0">
              <div className="flex justify-between font-bold bg-slate-500 text-white px-4 py-2 border border-slate-500">
                <span>Topic 2</span>
                <a href="#" className="text-blue-300 hover:underline">
                  Read more
                </a>
              </div>
              <div className="text-gray-700 flex justify-between items-center gap-4 px-2 py-1 border border-slate-500">
                <div className="font-medium text-gray-900">
                  <div>Post 1</div>
                  <div>Description post 1 .....</div>
                </div>
                <ul className="flex gap-4 text-gray-700 items-center pl-0 list-none m-0 mr-50">
                  <li>
                    <Image
                      className="rounded-full mx-auto"
                      src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                      alt="image description"
                      width={50}
                      height={100}
                    />
                  </li>
                  <li>
                    <div>comment</div>
                    <div>100</div>
                  </li>
                  <li>
                    <Image
                      className="rounded-full mx-auto"
                      src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                      alt="image description"
                      width={50}
                      height={100}
                    />
                  </li>
                  <li>
                    <div>post 1</div>
                    <div>11/11/2011</div>
                  </li>
                </ul>
              </div>
              <div className="text-gray-700 flex justify-between items-center gap-4 px-2 py-1 border border-slate-500">
                <div className="font-medium text-gray-900">
                  <div>Post 2</div>
                  <div>Description post 2 .....</div>
                </div>
                <ul className="flex gap-4 text-gray-700 items-center pl-0 list-none m-0 mr-50">
                  <li>
                    <Image
                      className="rounded-full mx-auto"
                      src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                      alt="image description"
                      width={50}
                      height={100}
                    />
                  </li>
                  <li>
                    <div>comment</div>
                    <div>100</div>
                  </li>
                  <li>
                    <Image
                      className="rounded-full mx-auto"
                      src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                      alt="image description"
                      width={50}
                      height={100}
                    />
                  </li>
                  <li>
                    <div>post 1</div>
                    <div>11/11/2011</div>
                  </li>
                </ul>
              </div>
              <div className="text-gray-700 flex justify-between items-center gap-4 px-2 py-1 border border-slate-500">
                <div className="font-medium text-gray-900">
                  <div>Post 3</div>
                  <div>Description post 3 .....</div>
                </div>
                <ul className="flex gap-4 text-gray-700 items-center pl-0 list-none m-0 mr-50">
                  <li>
                    <Image
                      className="rounded-full mx-auto"
                      src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                      alt="image description"
                      width={50}
                      height={100}
                    />
                  </li>
                  <li>
                    <div>comment</div>
                    <div>100</div>
                  </li>
                  <li>
                    <Image
                      className="rounded-full mx-auto"
                      src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                      alt="image description"
                      width={50}
                      height={100}
                    />
                  </li>
                  <li>
                    <div>post 1</div>
                    <div>11/11/2011</div>
                  </li>
                </ul>
              </div>
              <div className="text-gray-700 flex justify-between items-center gap-4 px-2 py-1 border border-slate-500 rounded-b">
                <div className="font-medium text-gray-900">
                  <div>Post 4</div>
                  <div>Description post 4 .....</div>
                </div>
                <ul className="flex gap-4 text-gray-700 items-center pl-0 list-none m-0 mr-50">
                  <li>
                    <Image
                      className="rounded-full mx-auto"
                      src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                      alt="image description"
                      width={50}
                      height={100}
                    />
                  </li>
                  <li>
                    <div>comment</div>
                    <div>100</div>
                  </li>
                  <li>
                    <Image
                      className="rounded-full mx-auto"
                      src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                      alt="image description"
                      width={50}
                      height={100}
                    />
                  </li>
                  <li>
                    <div>post 1</div>
                    <div>11/11/2011</div>
                  </li>
                </ul>
              </div>
              <div className="text-gray-700 flex justify-between items-center gap-4 px-2 py-1 border border-slate-500">
                <div className="font-medium text-gray-900">
                  <div>Post 5</div>
                  <div>Description post 5 .....</div>
                </div>
                <ul className="flex gap-4 text-gray-700 items-center pl-0 list-none m-0 mr-50">
                  <li>
                    <Image
                      className="rounded-full mx-auto"
                      src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                      alt="image description"
                      width={50}
                      height={100}
                    />
                  </li>
                  <li>
                    <div>comment</div>
                    <div>100</div>
                  </li>
                  <li>
                    <Image
                      className="rounded-full mx-auto"
                      src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                      alt="image description"
                      width={50}
                      height={100}
                    />
                  </li>
                  <li>
                    <div>post 1</div>
                    <div>11/11/2011</div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          {/* Right : 3/10 */}
          <div className="flex-1 basis-0 md:basis-2/10 bg-white border-l-2 border-gray-300 pl-4">
            <h2 className="text-xl font-semibold mb-4">LASTEST POSTS</h2>
            <ul className="list-none flex flex-col gap-4">
              <li className="mb-4">
                <h3>Post 1</h3>
                <div>Post 1 desc(cut 2 lines)</div>
                <div>11/11/2011</div>
                <Image
                  className="rounded-full"
                  src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                  alt="image description"
                  width={50}
                  height={100}
                />
              </li>
              <li className="mb-4">
                <h3>Post 1</h3>
                <div>Post 1 desc(cut 2 lines)</div>
                <div>11/11/2011</div>
                <Image
                  className="rounded-full"
                  src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                  alt="image description"
                  width={50}
                  height={100}
                />
              </li>
              <li className="mb-4">
                <h3>Post 1</h3>
                <div>Post 1 desc(cut 2 lines)</div>
                <div>11/11/2011</div>
                <Image
                  className="rounded-full"
                  src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                  alt="image description"
                  width={50}
                  height={100}
                />
              </li>
              <li className="mb-4">
                <h3>Post 1</h3>
                <div>Post 1 desc(cut 2 lines)</div>
                <div>11/11/2011</div>
                <Image
                  className="rounded-full"
                  src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                  alt="image description"
                  width={50}
                  height={100}
                />
              </li>
              <li className="mb-4">
                <h3>Post 1</h3>
                <div>Post 1 desc(cut 2 lines)</div>
                <div>11/11/2011</div>
                <Image
                  className="rounded-full"
                  src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                  alt="image description"
                  width={50}
                  height={100}
                />
              </li>
              <li className="mb-4">
                <h3>Post 1</h3>
                <div>Post 1 desc(cut 2 lines)</div>
                <div>11/11/2011</div>
                <Image
                  className="rounded-full"
                  src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                  alt="image description"
                  width={50}
                  height={100}
                />
              </li>
              <li className="mb-4">
                <h3>Post 1</h3>
                <div>Post 1 desc(cut 2 lines)</div>
                <div>11/11/2011</div>
                <Image
                  className="rounded-full"
                  src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                  alt="image description"
                  width={50}
                  height={100}
                />
              </li>
            </ul>
            <h2 className="text-xl font-semibold mt-4">TOP USERS</h2>
            <ul>
              <li className="flex justify-start">
                <Image
                  className="rounded-full mr-5"
                  src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                  alt="image description"
                  width={50}
                  height={100}
                />
                <div className="">
                  <div className="">Member 03</div>
                  <div className="">45</div>
                </div>
              </li>
              <li className="flex justify-start">
                <Image
                  className="rounded-full mr-5"
                  src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                  alt="image description"
                  width={50}
                  height={100}
                />
                <div className="">
                  <div className="">Member 03</div>
                  <div className="">45</div>
                </div>
              </li>
              <li className="flex justify-start">
                <Image
                  className="rounded-full mr-5"
                  src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                  alt="image description"
                  width={50}
                  height={100}
                />
                <div className="">
                  <div className="">Member 03</div>
                  <div className="">45</div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
