import React from "react";

const Disclaimer = () => {
  return (
    <section id="discalimer" style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>Disclaimer</h1>

        <p style={styles.text}>
          The MGXVerse Project is a decentralized blockchain-based initiative
          involving digital assets, artificial intelligence, metaverse
          infrastructure, and real-world representations of assets. All
          information, materials, communications, and content related to the
          Project are provided solely for general informational and educational
          purposes.
        </p>

        <p style={styles.text}>
          Nothing contained within the Project constitutes or shall be construed
          as a proposal, offer, solicitation, or recommendation to buy, sell, or
          hold any securities, digital assets, or financial instruments in any
          jurisdiction.
        </p>

        <h2 style={styles.heading}>1. Risk Disclosure</h2>
        <p style={styles.text}>
          Participation in the MGXVerse Project involves substantial risk,
          including but not limited to market volatility, regulatory
          uncertainty, technological failures, cybersecurity threats, smart
          contract vulnerabilities, and the potential for complete loss of
          funds or digital assets.
        </p>

        <p style={styles.text}>
          There is no guarantee regarding the performance, value, utility,
          liquidity, exchange listing, or future development of the Project or
          any associated tokens, where applicable.
        </p>

        <h2 style={styles.heading}>2. No Warranties</h2>
        <p style={styles.text}>
          The founders, developers, contributors, advisors, and affiliates of
          the MGXVerse Project make no representations or warranties, express or
          implied, regarding the accuracy, completeness, reliability, or
          timeliness of any information related to the Project.
        </p>

        <p style={styles.text}>
          All aspects of the Project are provided on an “as-is” and
          “as-available” basis, and any participation is undertaken entirely at
          the user’s own risk.
        </p>

        <h2 style={styles.heading}>3. No Ownership or Financial Rights</h2>
        <p style={styles.text}>
          Nothing within the MGXVerse Project grants or implies ownership,
          equity participation, profit-sharing rights, dividend entitlements,
          or claims to future revenues.
        </p>

        <h2 style={styles.heading}>4. Project Changes</h2>
        <p style={styles.text}>
          MGXVerse reserves the right to modify, suspend, postpone, or terminate
          the Project, in whole or in part, at any time without prior notice.
        </p>

        <p style={styles.text}>
          MGXVerse shall not be liable for any losses or damages arising from
          such changes or discontinuation.
        </p>

        <h2 style={styles.heading}>5. Legal Compliance & Liability Limitation</h2>
        <p style={styles.text}>
          Users are solely responsible for ensuring compliance with applicable
          laws, regulations, and restrictions within their respective
          jurisdictions.
        </p>

        <p style={styles.text}>
          To the maximum extent permitted by law, MGXVerse disclaims all
          liability for any direct, indirect, incidental, consequential, or
          economic losses arising from participation in or reliance upon the
          Project.
        </p>
      </div>
    </section>
  );
};

const styles = {
  page: {
    backgroundColor: "#000",
    minHeight: "100vh",
    padding: "80px 20px",
  },
  container: {
    maxWidth: "900px",
    margin: "0 auto",
  },
  title: {
    color: "#d4af37",
    fontSize: "2.5rem",
    marginBottom: "30px",
  },
  heading: {
    color: "#d4af37",
    fontSize: "1.4rem",
    marginBottom: "10px",
  },
  text: {
    color: "#d1d1d1",
    lineHeight: "1.7",
    marginBottom: "14px",
    fontSize: "1rem",
  },
};

export default Disclaimer;
