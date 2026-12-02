import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

// Source: "PennyTree POS User Terms and Conditions" (5 pages). Addresses intentionally omitted.

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="policy bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
    <h2 className="text-xl font-semibold text-foreground mb-4">{title}</h2>
    <div className="space-y-4 text-muted-foreground">{children}</div>
  </div>
);

const Bullets = ({ items }: { items: React.ReactNode[] }) => (
  <ul className="list-disc pl-5 space-y-2">
    {items.map((item, i) => (
      <li key={i}>{item}</li>
    ))}
  </ul>
);

const Mail = ({ to }: { to: string }) => (
  <a href={`mailto:${to}`} className="text-primary hover:underline">{to}</a>
);

const Phone = () => (
  <a href="tel:+2348152846097" className="text-primary hover:underline">+234 815 284 6097</a>
);

const scheduleOne: [string, string][] = [
  ['Terminal Access Fee', '₦25,000'],
  ['Transaction Fee (card payments)', '0.6% of each successful transaction, capped at ₦200 per transaction'],
  ['Transaction Fee (bank transfers)', '₦7 per inflow'],
  ['Failed Transaction Fee', 'Nil'],
  ['VAT and statutory charges', 'Where legally applicable'],
  ['Stamp duty', 'Applicable on transactions of ₦10,000 and above, in line with FIRS requirements'],
  ['Minimum Monthly Inflows', '₦3,000,000'],
  ['Measurement of minimum requirement', 'Total qualifying inflows during each calendar month'],
  ['Minimum Average Wallet Balance', 'No separate requirement'],
  ['Minimum Monthly POS Transaction Volume', 'No separate requirement'],
  ['User Support Hours', 'Normal business hours'],
  ['Voluntary Termination Notice', '7 days'],
  ['Return Period following PennyTree termination', '48 hours'],
  ['Settlement Timeline', "Instant, into the User's POS Wallet"],
];

const PosTerms = () => {
  return (
    <>
      <Navigation />
      <main>
        <section className="page-header py-16 bg-gradient-to-br from-gray-50 to-white">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              POS User Terms & Conditions
            </h1>
            <p className="text-lg text-muted-foreground mt-3">PennyTree Technologies</p>
          </div>
        </section>

        <section className="page-body py-16">
          <div className="container mx-auto px-4 max-w-4xl space-y-8">
            <Section title="1. Introduction and Acceptance">
              <p>
                These Terms and Conditions govern the application for, deployment, possession and use of Point of Sale (POS)
                terminals provided through PennyTree Technologies (&quot;PennyTree&quot;), and apply to individuals and
                businesses approved by PennyTree to use its POS services. By applying for, accepting or using a POS terminal,
                the user (&quot;User&quot;, &quot;you&quot; or &quot;your&quot;) agrees to be bound by these Terms, which the
                User must read and understand before accepting a POS terminal. Acceptance may be completed electronically
                through the PennyTree mobile application or another approved channel.
              </p>
            </Section>

            <Section title="2. Definitions">
              <p>For the purpose of these Terms:</p>
              <Bullets
                items={[
                  'PennyTree means PennyTree Technologies, the company providing the User with access to its POS services;',
                  'User means an individual or business approved by PennyTree to receive and use a POS terminal;',
                  'POS Terminal means the physical payment acceptance device provided to the User;',
                  "POS Wallet means the User's wallet maintained through the PennyTree platform, into which POS transaction proceeds are settled;",
                  'Transaction means a payment initiated through the POS terminal using an accepted payment method;',
                  'Successful Transaction means a transaction confirmed as successful through the POS terminal or approved transaction processing system;',
                  'Terminal Access Fee means the subsidised, non-refundable fee payable by the User for receiving and using a POS terminal;',
                  'Transaction Fee means the applicable charge deducted from successful POS transactions;',
                  "Monthly Inflows means the total qualifying funds credited into the User's POS Wallet during a calendar month, subject to PennyTree's applicable monitoring and eligibility rules; and",
                  'Applicable Laws means all relevant Nigerian laws, regulations, CBN directives, payment scheme rules and other regulatory requirements applicable to the POS services.',
                ]}
              />
            </Section>

            <Section title="3. Nature of the POS Service">
              <p>
                PennyTree provides POS terminals to approved Users to enable them to accept electronic payments for goods and
                services offered through their registered businesses. The service is intended for payment acceptance and is
                not an agency banking service for cash deposits, cash withdrawals or other banking transactions unless
                PennyTree expressly introduces such services under separate terms.
              </p>
              <p>
                PennyTree manages user sourcing, onboarding, terminal deployment arrangements and user-facing technical
                support, while transaction processing and settlement are undertaken through the relevant licensed banking and
                payment service partners. The User&apos;s contractual relationship for the POS service is with PennyTree, and
                no separate commercial agreement with PennyTree&apos;s terminal or processing partners is required merely to
                use the service. Nothing in these Terms transfers to PennyTree any responsibility that applicable law places on
                a licensed acquiring bank, processor, terminal owner or other regulated service provider.
              </p>
            </Section>

            <Section title="4. Eligibility and Application">
              <p>
                Both individuals and registered businesses may apply, subject to PennyTree&apos;s eligibility requirements. An
                applicant must have an active PennyTree account; complete the applicable Know Your Customer (KYC) verification
                and submit a POS application, both through the PennyTree mobile application; and satisfy PennyTree&apos;s POS
                eligibility requirements. Completion of KYC does not automatically qualify an applicant for a POS terminal.
              </p>
              <p>
                PennyTree may assess applications based on expected monthly inflows, previous PennyTree account activity and
                transaction history, risk assessment and compliance checks, and other internal POS eligibility requirements,
                and reserves the right to approve or reject any application, request additional information or documentation,
                decline an application where the applicant does not meet the applicable requirements or presents an
                unacceptable risk, and withhold reasons for rejection where disclosure is restricted by law or regulatory
                requirements. Where new risk, security or compliance concerns arise before deployment, PennyTree may cancel an
                approved request, request additional verification or decline deployment.
              </p>
            </Section>

            <Section title="5. Terminal Provision and Ownership">
              <p>
                POS terminals provided under this arrangement remain the property of the relevant third-party terminal owner.
                The User receives possession and permission to use the terminal strictly in accordance with these Terms, does
                not acquire legal ownership of it by paying the Terminal Access Fee, and shall not sell, transfer, pledge, lend,
                sublet or otherwise dispose of it. PennyTree may recover a terminal in accordance with these Terms and,
                following recovery, retain it and arrange for its redeployment to another approved User, subject to the rights
                of the terminal owner.
              </p>
            </Section>

            <Section title="6. Terminal Access Fee">
              <p>
                The User shall pay a subsidised Terminal Access Fee of ₦25,000 (Twenty-Five Thousand Naira) before the terminal
                is deployed, unless PennyTree communicates an applicable variation; any change to the fee shall be communicated
                through an approved PennyTree channel. The Terminal Access Fee is a non-refundable fee for receiving and using
                the terminal; it is not a rental fee or security deposit, does not confer ownership of the terminal, and shall
                not be refunded where PennyTree recovers the terminal because the User fails to meet the applicable operational
                requirements.
              </p>
            </Section>

            <Section title="7. Minimum Monthly Inflow Requirement">
              <p>
                Users are required to maintain a minimum monthly inflow of ₦3,000,000 (Three Million Naira) into their POS
                Wallet, based on the total qualifying funds credited during the relevant calendar month. The requirement relates
                to monthly inflows only; it is not a minimum closing balance, average wallet balance or minimum number or value
                of POS transactions. PennyTree may monitor monthly inflows and review compliance periodically, and may
                periodically review and revise the requirement, in which case it shall notify affected Users.
              </p>
              <p>
                Where a User fails to meet the requirement, PennyTree may recover the POS terminal. PennyTree may, at its
                discretion, give prior written notice and an opportunity to improve monthly inflows, but is not obligated to
                give prior notice or an improvement period before recovering the terminal. Recovery under this clause does not
                entitle the User to a refund of the Terminal Access Fee.
              </p>
            </Section>

            <Section title="8. POS Wallet and Transaction Settlement">
              <p>
                Proceeds from successful POS transactions shall be settled instantly into the User&apos;s POS Wallet, which has
                a dedicated account number, in accordance with applicable regulatory requirements and the approved processing
                and settlement arrangements. The User may transfer or withdraw available funds once credited, subject to
                applicable daily and monthly transaction limits, which PennyTree may determine or apply based on the
                User&apos;s account tier and KYC verification level, applicable regulatory requirements, risk assessment and
                transaction monitoring, and restrictions imposed by relevant banking and processing partners. Available
                balances and transaction limits may be affected by regulatory restrictions, investigations, reversals or other
                lawful wallet restrictions.
              </p>
            </Section>

            <Section title="9. Transaction Fees and Charges">
              <p>
                PennyTree shall charge the User a Transaction Fee of 0.6% of each successful card transaction, capped at ₦200
                per transaction, and ₦7 per inflow for bank transfers, as set out in Schedule 1. The Transaction Fee shall be
                automatically deducted from the transaction proceeds before the net proceeds are credited to the User&apos;s POS
                Wallet. Failed transactions shall not attract the Transaction Fee. Other POS-related charges may apply where
                necessary, provided they are communicated to the User.
              </p>
              <p>
                Applicable VAT and statutory charges shall be added where required by Nigerian law and, in line with FIRS
                requirements, stamp duty shall apply to transactions of ₦10,000 and above and be charged where required by
                applicable law. The User shall not impose a separate surcharge on customers for choosing to pay through a POS
                terminal or discriminate against customers who choose electronic payment.
              </p>
            </Section>

            <Section title="10. Supported Payment Methods">
              <p>
                Subject to terminal capability and availability, the POS terminal may accept Verve cards, Visa cards,
                Mastercard, contactless/NFC payments, bank transfers and QR code payments. The User shall only accept payment
                methods enabled on the terminal and shall not attempt to bypass the approved payment processing system or modify
                the terminal to accept unauthorised payment instructions.
              </p>
            </Section>

            <Section title="11. Failed Transactions and Reversals">
              <p>
                Where a customer&apos;s account is debited but the POS transaction fails or the payment does not reflect as
                successful, PennyTree shall initiate the applicable reversal process. Reversals may occur automatically and are
                generally processed promptly, but the actual reversal time may depend on the transaction, issuing bank,
                acquiring bank, switch and other relevant payment service providers, and PennyTree shall not guarantee an
                absolute reversal timeline where completion depends on external financial institutions or payment
                infrastructure. The User shall not treat an unsuccessful transaction as payment received merely because the
                customer presents a debit alert or SMS notification.
              </p>
            </Section>

            <Section title="12. Transaction Records and History">
              <p>
                Users may access available POS transaction information in the PennyTree application and on the POS terminal.
                This information may include successful and failed transactions, transaction fees deducted, reversals and
                refunds recorded through the payment system, and transaction dates, amounts and references. The User shall
                provide relevant transaction records and supporting documents to PennyTree when requested for compliance
                checks, investigations or dispute resolution.
              </p>
            </Section>

            <Section title="13. Transaction Monitoring and Compliance">
              <p>
                PennyTree may monitor transactions processed through the User&apos;s POS terminal to identify unusual or
                suspicious transaction patterns, detect possible fraud or terminal misuse, monitor compliance with the minimum
                monthly inflow requirement and conduct investigations where necessary, and the User shall cooperate with
                reasonable transaction monitoring and compliance requests.
              </p>
              <p>
                The User shall not use the terminal for fraudulent, illegal or money laundering activities, for processing
                transactions on behalf of another individual or business, or for activities prohibited by CBN regulations or
                other applicable Nigerian laws. PennyTree may take appropriate action where suspicious activity, fraud, misuse
                or regulatory non-compliance is identified.
              </p>
            </Section>

            <Section title="14. User Obligations and Terminal Usage">
              <p>
                The User shall use the POS terminal only for transactions relating to the registered business approved by
                PennyTree, and not for another business, even one owned or operated by the same User. Individual Users are not
                permitted to use the POS terminal for roadside business. The User shall not allow any third party, individual
                or business to use the terminal, or lend, transfer, sublet or make it available for use by another person. The
                User shall ensure that all transactions processed through the terminal relate to genuine goods or services
                supplied by the User, and shall comply with applicable payment procedures, security requirements and regulatory
                instructions communicated by PennyTree.
              </p>
            </Section>

            <Section title="15. Terminal Location and Relocation">
              <p>
                The User shall operate the POS terminal at the business location disclosed during the application process or
                subsequently approved by PennyTree, shall notify PennyTree before relocating the terminal, and shall not
                deliberately misrepresent the location at which it is being operated. PennyTree may request updated business
                location details or conduct location verification where the User relocates, unauthorised terminal use is
                suspected or periodic compliance checks are required. All terminal location requirements remain subject to
                applicable CBN directives and terminal geo-location requirements.
              </p>
            </Section>

            <Section title="16. Cardholder and Payment Security">
              <p>
                The User shall never request or require a customer to disclose their card PIN, or record, store or retain a
                customer&apos;s PIN. The User shall not retain customer card details for future transactions without proper
                legal authorisation or process a transaction without the customer&apos;s consent; shall ensure the amount
                displayed on the terminal is accurate before the customer authorises payment; shall provide a printed or
                electronic transaction receipt where available; shall confirm that a transaction is successful before releasing
                goods or providing services, verifying its status through the POS terminal or approved transaction records
                rather than relying solely on customer debit alerts; and shall take reasonable steps to detect suspicious or
                unauthorised payment activity and follow applicable payment security procedures.
              </p>
            </Section>

            <Section title="17. Terminal Security and Maintenance">
              <p>
                The User shall keep the POS terminal safe and secure, prevent unauthorised persons from accessing or operating
                it, and take reasonable precautions against its theft, damage and misuse. The User shall not tamper with, modify
                or interfere with its hardware or software; open, dismantle or attempt unauthorised repairs on it; install
                unauthorised applications or software; remove or alter its identification, branding or security labels; or
                permit unauthorised technicians to work on it. The User shall immediately notify PennyTree if the terminal is
                stolen, missing, compromised or suspected to have been tampered with.
              </p>
            </Section>

            <Section title="18. Terminal Damage, Loss and Repairs">
              <p>
                Where a terminal is damaged, the User shall notify PennyTree through its available support channels, shall not
                attempt to repair the terminal independently or take it to an unauthorised repair centre, and shall deal
                directly with PennyTree regarding repairs and replacement arrangements. Where the damage is attributable to the
                User&apos;s misuse, negligence or unauthorised handling, the User may be required to pay the applicable repair or
                replacement cost, subject to applicable law. Where the terminal is lost or stolen while in the User&apos;s
                possession, the User shall be responsible for the applicable replacement cost, subject to the circumstances and
                applicable law. Manufacturing defects shall be handled at PennyTree&apos;s expense and, where such a defect
                cannot be repaired, PennyTree shall arrange a replacement terminal at no additional cost to the User.
              </p>
            </Section>

            <Section title="19. Technical Support">
              <p>
                PennyTree shall provide User-facing POS technical support during normal business hours and make reasonable
                efforts to assist Users with technical problems relating to the POS service. Users may contact PennyTree through
                in-app customer support, telephone on <Phone />, WhatsApp support through the designated PennyTree support
                channel, or email at <Mail to="support@mypennytree.com" />; general enquiries may also be sent to{' '}
                <Mail to="hello@mypennytree.com" />.
              </p>
              <p>
                The User shall provide relevant information, transaction references and other details reasonably required to
                investigate a technical issue. Support availability and service arrangements remain subject to applicable
                regulatory requirements and the service arrangements with authorised technical service providers.
              </p>
            </Section>

            <Section title="20. Service Interruptions and Maintenance">
              <p>
                Planned maintenance may occasionally affect POS services, and PennyTree shall notify affected Users of planned
                maintenance where reasonably possible. Where an interruption occurs, PennyTree shall make reasonable efforts to
                restore the affected services. The User acknowledges that service interruptions may arise from network
                failures, payment infrastructure problems, maintenance, power issues or other external technical circumstances.
              </p>
            </Section>

            <Section title="21. Customer Complaints and Commercial Disputes">
              <p>
                Any disagreement between the User and a customer relating to the User&apos;s goods, services, pricing, delivery,
                product quality or commercial refunds remains the responsibility of the User and the customer, and PennyTree
                shall not be responsible for deciding or resolving such ordinary commercial disputes. The User remains
                responsible for its own business activities, goods, services and dealings with customers, while PennyTree
                remains responsible for the POS services and contractual obligations it has undertaken under these Terms. This
                clause does not exclude PennyTree&apos;s or any relevant payment service provider&apos;s responsibilities for
                payment processing errors, reversals, unauthorised transactions or other obligations imposed by applicable law.
              </p>
            </Section>

            <Section title="22. Disputed Transactions and Chargebacks">
              <p>
                Where a customer disputes a POS transaction, alleges an unauthorised payment or initiates a chargeback,
                PennyTree may investigate the transaction in accordance with applicable payment scheme rules and regulatory
                requirements and, where justified by the circumstances, restrict the disputed amount while the investigation is
                ongoing. The User shall cooperate with investigations and provide requested information, including POS
                transaction receipts, sales invoices or receipts, proof of delivery of goods or completion of services and any
                other relevant documents requested by PennyTree, within the timeframe communicated by PennyTree or required by
                applicable regulatory or payment scheme rules.
              </p>
              <p>
                Where a disputed transaction is determined to be invalid or fraudulent as a result of the User&apos;s actions,
                negligence, connivance or failure to comply with applicable POS procedures, the User may be held financially
                responsible to the extent permitted by applicable law and payment scheme rules. Where a chargeback is decided
                against the User, PennyTree may deduct the disputed amount from the User&apos;s POS Wallet and recover any
                outstanding amount from the User where the wallet balance is insufficient. Nothing in this clause makes the User
                automatically responsible for every chargeback or payment dispute.
              </p>
            </Section>

            <Section title="23. Suspension and Account Restrictions">
              <p>
                PennyTree may restrict, suspend or freeze the User&apos;s POS Wallet where reasonably necessary and subject to
                applicable law, including where fraud or suspicious activity is suspected, the User violates these Terms, a
                lawful regulatory or law enforcement instruction is received, the wallet is involved in a disputed or
                suspicious transaction, or security or compliance concerns arise.
              </p>
              <p>
                PennyTree may immediately suspend the POS terminal where unauthorised or suspicious transaction activity is
                identified, investigate the circumstances, request relevant information from the User and, where necessary,
                restrict access to the POS service while an investigation is ongoing. The User shall cooperate with
                investigations and provide requested information within the specified timeframe.
              </p>
            </Section>

            <Section title="24. Terminal Inspection">
              <p>
                PennyTree may inspect or verify a POS terminal during routine compliance checks, where damage or misuse is
                suspected, before accepting a returned terminal, or when investigating a transaction dispute or security
                incident. PennyTree may rely on a qualified technician to assess the condition of a terminal, determine the
                cause of damage or verify whether a fault is attributable to manufacturing defects, misuse or other causes.
              </p>
            </Section>

            <Section title="25. User Data and Confidentiality">
              <p>
                The User shall handle customer information collected during POS transactions securely, shall not disclose,
                misuse or improperly process customer personal or payment information, and shall comply with applicable
                Nigerian data protection laws and regulations.
              </p>
              <p>
                PennyTree may process and share relevant User information and transaction data with licensed banking partners,
                payment processors, terminal service providers and other authorised service providers where necessary for
                transaction processing and settlement, fraud prevention and investigations, regulatory and compliance
                obligations, and technical support and dispute resolution. Information shall be handled in accordance with
                applicable data protection, confidentiality and security requirements, and nothing in these Terms limits any
                statutory data protection or security obligations imposed on either party.
              </p>
            </Section>

            <Section title="26. Termination by the User">
              <p>
                The User may voluntarily terminate the POS arrangement by giving PennyTree at least seven (7) days&apos; prior
                written notice. Upon termination, the User shall return the POS terminal to a PennyTree representative or
                authorised collection agent in good working condition, subject to reasonable wear and tear and any other
                condition expressly agreed between the parties, and shall settle any outstanding obligations arising under
                these Terms.
              </p>
            </Section>

            <Section title="27. Termination by PennyTree">
              <p>
                PennyTree may terminate the User&apos;s POS arrangement where the User repeatedly fails to meet the minimum
                monthly inflow requirement, commits fraud or engages in illegal activities, breaches these Terms, or creates
                unacceptable regulatory, financial or security risks, or where PennyTree discontinues the relevant POS service.
              </p>
              <p>
                For ordinary contractual or performance-related termination, PennyTree may give a reasonable notice period
                determined at its discretion, but may terminate the arrangement immediately where circumstances involve fraud,
                serious misconduct, regulatory instructions or security risks. Termination shall not affect any rights or
                obligations accrued before the termination date.
              </p>
            </Section>

            <Section title="28. Recovery and Return of Terminals">
              <p>
                PennyTree may recover a terminal where the User fails to meet the minimum monthly inflow requirement or breaches
                these Terms, and may do so without prior notice where permitted under these Terms. Where PennyTree terminates
                the User&apos;s POS arrangement, the User shall return the terminal within forty-eight (48) hours of receiving
                the termination notice. Where the User fails to return the terminal within the required period, PennyTree may
                take reasonable steps to recover the terminal directly, restrict the User&apos;s POS Wallet where legally
                justified, recover the applicable terminal replacement cost or resulting losses, and take further legal action
                where necessary.
              </p>
            </Section>

            <Section title="29. SIM Card, Data and Connectivity">
              <p>
                The User shall be responsible for providing and paying for the SIM card, internet data and connectivity
                required to operate the POS terminal, and shall ensure that the terminal has sufficient connectivity to process
                transactions. PennyTree shall not be responsible for interruptions caused solely by the User&apos;s failure to
                provide adequate network connectivity.
              </p>
            </Section>

            <Section title="30. Changes to These Terms">
              <p>
                PennyTree may amend these Terms where necessary to reflect operational, commercial, technical, regulatory or
                legal changes, shall notify Users of material changes, and shall make updated Terms available through the
                PennyTree mobile application or another official communication channel. Continued use of the POS service after
                the effective date of revised Terms may constitute acceptance of them, where permitted by applicable law. Where
                a change materially affects the User&apos;s rights or obligations, the User may discontinue the POS service in
                accordance with the applicable termination provisions.
              </p>
            </Section>

            <Section title="31. Notices and Official Communications">
              <p>
                Official communications and notices to Users may be delivered through in-app notifications, the email address
                registered to the User&apos;s PennyTree account, or PennyTree&apos;s official social media channels. Notices
                directed to a specific User, including termination notices, shall be delivered through the User&apos;s
                registered in-app notification channel or registered email address, while social media may be used for general
                announcements and public notices. The User shall ensure that its registered contact information remains
                accurate and up to date.
              </p>
            </Section>

            <Section title="32. Force Majeure">
              <p>
                Neither party shall be held liable for a delay or failure to perform an obligation to the extent that it results
                from an event beyond its reasonable control, which may include natural disasters; war, civil unrest or
                government restrictions; widespread network or telecommunications failures; power grid failures; major
                cyberattacks or external infrastructure disruptions; and other events beyond the affected party&apos;s
                reasonable control. The affected party shall make reasonable efforts to reduce the effects of the event and
                resume performance when reasonably possible. This clause shall not excuse obligations that cannot lawfully be
                excluded or delayed.
              </p>
            </Section>

            <Section title="33. Relationship Between the Parties">
              <p>
                Nothing in these Terms shall be interpreted as creating a partnership, employment relationship, joint venture
                or general agency relationship between PennyTree and the User. The User operates an independent business,
                remains responsible for its own business operations and commercial dealings, and shall not represent itself as
                an employee, branch, representative or authorised agent of PennyTree except where expressly authorised in
                writing.
              </p>
            </Section>

            <Section title="34. Governing Law and Dispute Resolution">
              <p>
                These Terms shall be governed by and interpreted in accordance with the laws of the Federal Republic of
                Nigeria. The parties shall first try to resolve any dispute arising from these Terms through mutual discussions
                and amicable settlement; where it cannot be resolved amicably, either party may refer the matter to a court of
                competent jurisdiction in Nigeria. Nothing in this clause prevents either party from seeking urgent legal relief
                where necessary.
              </p>
            </Section>

            <Section title="35. General Provisions">
              <p>
                If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions shall continue
                to apply to the extent permitted by law. A failure or delay by PennyTree in enforcing any provision shall not
                constitute a waiver of its rights. These Terms, together with any applicable fee schedule and accepted POS
                application details, constitute the agreement between PennyTree and the User regarding the POS service. Where a
                provision conflicts with a mandatory regulatory requirement, the applicable regulatory requirement shall
                prevail.
              </p>
            </Section>

            <Section title="Schedule 1: POS Fees and Commercial Details">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Item</TableHead>
                    <TableHead>Applicable detail</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {scheduleOne.map(([item, detail]) => (
                    <TableRow key={item}>
                      <TableCell className="font-semibold text-foreground">{item}</TableCell>
                      <TableCell>{detail}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Section>

            <Section title="Schedule 2: User Acknowledgement">
              <p>By accepting these Terms, the User confirms that:</p>
              <ol className="list-decimal pl-5 space-y-2">
                <li>They have read and understood these Terms.</li>
                <li>They understand that the POS terminal remains the property of its designated owner.</li>
                <li>They understand that the Terminal Access Fee does not transfer ownership of the terminal.</li>
                <li>They agree to use the terminal only for their approved registered business.</li>
                <li>They agree to comply with the applicable transaction, security and operational requirements.</li>
                <li>They understand that the minimum monthly inflow requirement is ₦3,000,000.</li>
                <li>They understand the applicable transaction charges and terminal recovery conditions.</li>
                <li>They agree to return the terminal when required under these Terms.</li>
              </ol>
            </Section>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default PosTerms;
