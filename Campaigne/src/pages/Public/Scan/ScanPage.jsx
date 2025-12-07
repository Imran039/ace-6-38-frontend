/**
 * Scan Page - QR code scanner page
 */

import ArgonBox from "components/ArgonBox";
import Scanner from "components/Scanner";

function ScanPage() {
  return (
    <ArgonBox minHeight="100vh">
      <Scanner />
    </ArgonBox>
  );
}

export default ScanPage;

