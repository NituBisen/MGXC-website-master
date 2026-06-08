import React from "react";

const Terms = () => {
  return (
    <section id="terms" style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>MGXVerse Project – Terms & Conditions</h1>

        <p style={styles.text}>
          The Terms and Conditions (“Terms”) govern the engagement with and
          interaction in the MGXVerse Project, including its blockchain
          ecosystem, platform utilities, digital tokens (if any), metaverse
          elements, AI integrations, real-life representation of assets,
          governance, and all other related materials. By using, registering,
          endorsing, or otherwise participating in the MGXVerse Project in any
          form, you acknowledge that you have read, understood, and legally
          agreed to be bound by these Terms.
        </p>

        <h2 style={styles.heading}>1. Nature of the Project</h2>
        <p style={styles.text}>
          The MGXVerse Project is a blockchain-based initiative focused on
          exploring decentralized applications, digital ecosystems, and virtual
          infrastructure. The Project and all associated materials are provided
          strictly on an “as-is” and “as-available” basis.
        </p>

        <p style={styles.text}>
          Nothing contained within the Project documentation, communications,
          or materials shall be construed as financial, investment, legal, tax,
          or regulatory advice, nor as an offer or solicitation to buy
          securities, financial instruments, or investment products in any
          jurisdiction.
        </p>

        <h2 style={styles.heading}>2. Risk Disclosure</h2>
        <p style={styles.text}>
          Participation in the MGXVerse Project involves significant risks,
          including but not limited to market volatility, regulatory changes,
          technical failures, smart contract vulnerabilities, cybersecurity
          attacks, loss of private keys, protocol upgrades, governance
          decisions, and the possibility of complete loss of value.
        </p>

        <p style={styles.text}>
          You expressly acknowledge that blockchain technology and digital
          assets remain experimental and may be subject to unforeseen risks.
          You accept full responsibility for any risks associated with your
          participation in the Project.
        </p>

        <h2 style={styles.heading}>3. Eligibility</h2>
        <p style={styles.text}>
          Participation in the MGXVerse Project is limited to individuals who
          are at least eighteen (18) years of age and who are legally permitted
          to engage in blockchain and digital asset activities under the laws of
          their jurisdiction.
        </p>

        <p style={styles.text}>
          You represent and warrant that your participation does not violate any
          applicable laws, regulations, sanctions, or restrictions, including
          securities laws, anti-money laundering (AML), counter-terrorism
          financing (CTF), and tax regulations.
        </p>

        <h2 style={styles.heading}>4. Tokens</h2>
        <p style={styles.text}>
          Any tokens associated with the MGXVerse Project are not equity,
          ownership interests, profit-sharing instruments, dividend rights,
          voting rights in a legal entity, or claims to future revenues. Such
          tokens, if applicable, are strictly utility, access, governance, or
          functional tokens within the Project ecosystem.
        </p>

        <p style={styles.text}>
          MGXVerse does not guarantee token value, liquidity, exchange listings,
          or market availability.
        </p>

        <h2 style={styles.heading}>5. Intellectual Property</h2>
        <p style={styles.text}>
          All intellectual property related to the MGXVerse Project, including
          software, smart contracts, branding, documentation, designs, code, and
          proprietary concepts, is the exclusive property of MGXVerse or its
          licensors.
        </p>

        <p style={styles.text}>
          No rights or licenses are granted except where explicitly stated.
          Unauthorized use, reproduction, or exploitation of the Project’s
          intellectual property is strictly prohibited.
        </p>

        <h2 style={styles.heading}>6. Project Modifications</h2>
        <p style={styles.text}>
          MGXVerse reserves the right, at its sole discretion and without
          obligation, to amend, suspend, restructure, pause, or terminate any
          part of the Project, including token mechanics, governance models,
          utilities, roadmaps, or features.
        </p>

        <p style={styles.text}>
          MGXVerse shall not be liable for any losses arising from such changes
          or discontinuation.
        </p>

        <h2 style={styles.heading}>7. Limitation of Liability</h2>
        <p style={styles.text}>
          To the maximum extent permitted by law, MGXVerse, its founders,
          developers, contributors, advisors, affiliates, and partners shall not
          be liable for any direct, indirect, incidental, consequential,
          punitive, or economic damages.
        </p>

        <p style={styles.text}>
          Participants expressly waive any claims against MGXVerse related to
          Project performance or outcomes.
        </p>

        <h2 style={styles.heading}>8. Indemnification</h2>
        <p style={styles.text}>
          You agree to fully indemnify, defend, and hold harmless MGXVerse and
          all parties associated with the Project from any claims, damages,
          liabilities, losses, penalties, or expenses arising from your
          participation or breach of these Terms.
        </p>

        <h2 style={styles.heading}>9. Third-Party Systems</h2>
        <p style={styles.text}>
          The MGXVerse Project may integrate or rely on third-party technologies,
          platforms, or protocols. MGXVerse does not control or guarantee their
          performance and assumes no liability for failures or losses arising
          from their use.
        </p>

        <h2 style={styles.heading}>10. Entire Agreement & Updates</h2>
        <p style={styles.text}>
          These Terms constitute the entire agreement governing participation
          in the MGXVerse Project and supersede all prior communications.
        </p>

        <p style={styles.text}>
          MGXVerse reserves the right to modify these Terms at any time.
          Continued participation constitutes acceptance of the updated Terms.
        </p>

        <h2 style={styles.heading}>11. Governing Law</h2>
        <p style={styles.text}>
          These Terms shall be governed by and interpreted in accordance with
          applicable laws, without regard to conflict-of-law principles.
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

export default Terms;
