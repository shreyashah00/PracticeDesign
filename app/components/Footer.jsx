import React from 'react'

const Footer = () => {
  return (
    <>

      <footer className="bg-[#F7F2EF] mt-0 py-6 px-6 text-gray-700">

        <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">

         
          <div>
            <h4 className="font-semibold mb-2">Platform</h4>
            <ul className="space-y-1 text-sm">
              <li>Pricing</li>
              <li>Sign up free</li>
              <li>Demo</li>
              <li>Community</li>
              <li>Website builder</li>
              <li>Digital products</li>
            </ul>
          </div>

          
          <div>
            <h4 className="font-semibold mb-2">Support</h4>
            <ul className="space-y-1 text-sm">
              <li>Contact us</li>
              <li>Help center</li>
              <li>Hire a Podia pro</li>
              <li>Creator community</li>
              <li>Podia 101</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Features</h4>
            <ul className="space-y-1 text-sm">
              <li>Online courses</li>
              <li>Downloads</li>
              <li>Webinars</li>
              <li>Coaching</li>
              <li>Email marketing</li>
              <li>All features</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Compare</h4>
            <ul className="space-y-1 text-sm">
              <li>Kajabi</li>
              <li>Teachable</li>
              <li>Thinkific</li>
              <li>Patreon</li>
              <li>Gumroad</li>
              <li>Podia alternatives</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Resources</h4>
            <ul className="space-y-1 text-sm">
              <li>Examples</li>
              <li>Creator stories</li>
              <li>Blog</li>
              <li>Free tools</li>
              <li>All resources</li>
            </ul>
          </div>

        </div>

        <div className="max-w-6xl mx-auto mt-10 border-t pt-6 text-sm text-gray-500">
          Podia Labs, Inc.  2023 — <span className="underline">Terms</span> — <span className="underline">Privacy</span>
        </div>

      </footer>
    </>
  )
}

export default Footer
