export default function Footer() {
  return (
    <footer className="bg-gray-100 mt-12 border-t border-gray-300">
      <div className="max-w-6xl mx-auto py-10 px-4 grid grid-cols-1 sm:grid-cols-3 gap-8 text-gray-700">
        <div>
          <h3 className="font-semibold mb-3">Support</h3>
          <ul className="space-y-1 text-sm">
            <li>Help Centre</li>
            <li>AirCover</li>
            <li>Combating discrimination</li>
            <li>Supporting people with disabilities</li>
            <li>Cancellation options</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Hosting</h3>
          <ul className="space-y-1 text-sm">
            <li>Local home</li>
            <li>Cover for hosts</li>
            <li>Hosting resources</li>
            <li>Community forum</li>
            <li>Hosting responsibly</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Localhost</h3>
          <ul className="space-y-1 text-sm">
            <li>Newsroom</li>
            <li>New Features</li>
            <li>Careers</li>
            <li>Investres</li>
            <li>Gift cards</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-300 text-center text-sm text-gray-500 py-4">
        © 2023 Localhost, Inc. All Rights Reserved
        <div className="mt-2 space-x-4">
          <a href="#" className="hover:underline">Privacy Policy</a>
          <a href="#" className="hover:underline">Terms & Conditions</a>
          <a href="#" className="hover:underline">Contact us</a>
        </div>
      </div>
    </footer>
  );
}
