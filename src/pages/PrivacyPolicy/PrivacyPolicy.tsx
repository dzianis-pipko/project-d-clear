import React from "react";
import styles from "./privacyPolicy.module.scss";
import { useTitle } from "../../utils/helpers.ts";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const PrivacyPolicy: React.FC = () => {
  const documentTitle: string = document.title;
  const sitename: string[] = documentTitle.split("|");
  useTitle(`${sitename[0]} | Privacy Policy`);

  const specificText = `Mobile Device Data. We automatically collect device
                    information (such as your mobile device ID, model, and
                    manufacturer), operating system, version information and
                    system configuration information, device and application
                    identification numbers, browser type and version, hardware
                    model Internet service provider and/or mobile carrier, and
                    Internet Protocol (IP) address (or proxy server). If you are
                    using our application(s), we may also collect information
                    about the phone network associated with your mobile device,
                    your mobile device’s operating system or platform, the type
                    of mobile device you use, your mobile device’s unique device
                    ID, and information about the features of our application(s)
                    you accessed.`;
  const specifikTextSecond = `We do not knowingly solicit data from or market to children under 18 years of age. By using the Services, you represent that you are at least 18 or that you are the parent or guardian of such a minor and consent to such minor dependent’s use of the Services. If we learn that personal information from users less than 18 years of age has been collected, we will deactivate the account and take reasonable measures to promptly delete such data from our records. If you become aware of any data we may have collected from children under age 18, please contact us at`;
  const specificTextThird = `Inferences drawn from any of the collected personal information listed above to create a profile or summary about, for example, an individual’s preferences and characteristics`;
  return (
    <motion.main
      className={styles.main}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "ease" }}
    >
      <section className={styles.content}>
        <div className="container">
          <div className={styles.contentWrapper}>
            {/* == */}
            <div className={styles.servicesInfoWrapItem}>
              <h2>PRIVACY POLICY</h2>

              <p className={styles.servicesInfoDesc}>
                Last updated June 29, 2023
              </p>
            </div>
            {/*  */}

            <div className={styles.servicesInfoWrapItem}>
              <p className={styles.servicesInfoDescItem}>
                This privacy notice for ClearVote OÜ ("Company," "we," "us," or
                "our"), describes how and why we might collect, store, use,
                and/or share ("process") your information when you use our
                services ("Services"), such as when you:
              </p>

              <ul>
                <li>
                  <p className={styles.servicesInfoText}>
                    Visit our website at{" "}
                    <span>
                      <a
                        href="https://www.clearvote.io"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        https://www.clearvote.io
                      </a>
                    </span>{" "}
                    , or any website of ours that links to this privacy notice
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Download and use our mobile application (ClearVoteApp), or
                    any other application of ours that links to this privacy
                    notice
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Engage with us in other related ways, including any sales,
                    marketing, or events
                  </p>
                </li>
              </ul>
              <p className={styles.servicesInfoDescItem}>
                Questions or concerns? Reading this privacy notice will help you
                understand your privacy rights and choices. If you do not agree
                with our policies and practices, please do not use our Services.
                If you still have any questions or concerns, please contact us
                at{" "}
                <Link
                  className={styles.servicesInfoDescItemEmail}
                  to="mailto:info@clearvote.io"
                >
                  info@clearvote.io
                </Link>
              </p>
            </div>
            {/*  */}
            <div className={styles.servicesInfoWrapItem}>
              <h3>SUMMARY OF KEY POINTS</h3>

              <p className={styles.servicesInfoDescItemSecond}>
                This summary provides key points from our privacy notice, but
                you can find out more details about any of these topics by
                clicking the link following each key point or by using our{" "}
                <span>
                  <a
                    href="https://app.termly.io/dashboard/website/fc69ce0f-1c21-4e1c-966b-d21f83bbdb67/privacy-policy#toc"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    table of contents
                  </a>
                </span>{" "}
                below to find the section you are looking for.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                What personal information do we process? When you visit, use, or
                navigate our Services, we may process personal information
                depending on how you interact with ClearVote OÜ and the
                Services, the choices you make, and the products and features
                you use. Learn more about personal information you disclose to
                us.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                Do we process any sensitive personal information? We may process
                sensitive personal information when necessary with your consent
                or as otherwise permitted by applicable law. Learn more about{" "}
                <span>
                  <a
                    href="https://app.termly.io/dashboard/website/fc69ce0f-1c21-4e1c-966b-d21f83bbdb67/privacy-policy#sensitiveinfo"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    sensitive information we process
                  </a>
                </span>{" "}
                .
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                Do we receive any information from third parties? We may receive
                information from public databases, marketing partners, social
                media platforms, and other outside sources. Learn more about
                <span>
                  <a
                    href="https://app.termly.io/dashboard/website/fc69ce0f-1c21-4e1c-966b-d21f83bbdb67/privacy-policy#othersources"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    information collected from other sources
                  </a>
                </span>{" "}
                .
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                How do we process your information? We process your information
                to provide, improve, and administer our Services, communicate
                with you, for security and fraud prevention, and to comply with
                law. We may also process your information for other purposes
                with your consent. We process your information only when we have
                a valid legal reason to do so. Learn more about{" "}
                <span>
                  <a
                    href="https://app.termly.io/dashboard/website/fc69ce0f-1c21-4e1c-966b-d21f83bbdb67/privacy-policy#infouse"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    how we process your information
                  </a>
                </span>{" "}
                .
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                In what situations and with which types of parties do we share
                personal information? We may share information in specific
                situations and with specific categories of third parties. Learn
                more about{" "}
                <span>
                  <a
                    href="https://app.termly.io/dashboard/website/fc69ce0f-1c21-4e1c-966b-d21f83bbdb67/privacy-policy#whoshare"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    when and with whom we share your personal information
                  </a>
                </span>{" "}
                .
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                How do we keep your information safe? We have organizational and
                technical processes and procedures in place to protect your
                personal information. However, no electronic transmission over
                the internet or information storage technology can be guaranteed
                to be 100% secure, so we cannot promise or guarantee that
                hackers, cybercriminals, or other unauthorized third parties
                will not be able to defeat our security and improperly collect,
                access, steal, or modify your information. Learn more about{" "}
                <span>
                  <a
                    href="https://app.termly.io/dashboard/website/fc69ce0f-1c21-4e1c-966b-d21f83bbdb67/privacy-policy#infosafe"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    how we keep your information safe
                  </a>
                </span>{" "}
                .
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                What are your rights? Depending on where you are located
                geographically, the applicable privacy law may mean you have
                certain rights regarding your personal information. Learn more
                about{" "}
                <span>
                  <a
                    href="https://app.termly.io/dashboard/website/fc69ce0f-1c21-4e1c-966b-d21f83bbdb67/privacy-policy#privacyrights"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    your privacy rights
                  </a>
                </span>{" "}
                .
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                How do you exercise your rights? The easiest way to exercise
                your rights is by submitting a{" "}
                <span>
                  <a
                    href="https://app.termly.io/notify/f6ec963e-6edc-4c3a-af18-f0ce30d368c3"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    data subject access request
                  </a>
                </span>{" "}
                , or by contacting us. We will consider and act upon any request
                in accordance with applicable data protection laws. .
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                Want to learn more about what ClearVote OÜ does with any
                information we collect?{" "}
                <span>
                  <a
                    href="https://app.termly.io/dashboard/website/fc69ce0f-1c21-4e1c-966b-d21f83bbdb67/privacy-policy#toc"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Review the privacy notice in full
                  </a>
                </span>{" "}
                .
              </p>
            </div>
            {/*  */}
            <div className={styles.servicesInfoWrapItem}>
              <h3>1. WHAT INFORMATION DO WE COLLECT?</h3>

              <p className={styles.servicesInfoDescItemSecond}>
                Personal information you disclose to us
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                In Short: We collect personal information that you provide to
                us.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                We collect personal information that you voluntarily provide to
                us when you register on the Services, express an interest in
                obtaining information about us or our products and Services,
                when you participate in activities on the Services, or otherwise
                when you contact us.
              </p>
              <p className={styles.servicesInfoDescItem}>
                Personal Information Provided by You. The personal information
                that we collect depends on the context of your interactions with
                us and the Services, the choices you make, and the products and
                features you use. The personal information we collect may
                include the following:
              </p>
              <ul>
                <li>
                  <p className={styles.servicesInfoText}>names</p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>email addresses</p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>mailing addresses</p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>phone numbers</p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>usernames</p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>billing addresses</p>
                </li>
              </ul>
              <p className={styles.servicesInfoDescItem}>
                Sensitive Information. When necessary, with your consent or as
                otherwise permitted by applicable law, we process the following
                categories of sensitive information:{" "}
              </p>
              <ul>
                <li>
                  <p className={styles.servicesInfoText}>financial data</p>
                </li>
              </ul>
              <p className={styles.servicesInfoDescItemSecond}>
                Social Media Login Data. We may provide you with the option to
                register with us using your existing social media account
                details, like your Facebook, Twitter, or other social media
                account. If you choose to register in this way, we will collect
                the information described in the section called "{" "}
                <span>
                  <a
                    href="https://app.termly.io/dashboard/website/fc69ce0f-1c21-4e1c-966b-d21f83bbdb67/privacy-policy#sociallogins"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    HOW DO WE HANDLE YOUR SOCIAL LOGINS
                  </a>
                </span>{" "}
                ?" below.
              </p>
            </div>
            {/*  */}
            <div className={styles.servicesInfoWrapItem}>
              <p className={styles.servicesInfoDescItem}>
                Application Data. If you use our application(s), we also may
                collect the following information if you choose to provide us
                with access or permission:
              </p>
              <ul>
                <li>
                  <p className={styles.servicesInfoText}>
                    Mobile Device Access. We may request access or permission to
                    certain features from your mobile device, including your
                    mobile device's reminders, sms messages, social media
                    accounts, contacts, calendar, and other features. If you
                    wish to change our access or permissions, you may do so in
                    your device's settings.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>{specificText}</p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Push Notifications. We may request to send you push
                    notifications regarding your account or certain features of
                    the application(s). If you wish to opt out from receiving
                    these types of communications, you may turn them off in your
                    device's settings.
                  </p>
                </li>
              </ul>
              <p className={styles.servicesInfoDescItemSecond}>
                This information is primarily needed to maintain the security
                and operation of our application(s), for troubleshooting, and
                for our internal analytics and reporting purposes.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                All personal information that you provide to us must be true,
                complete, and accurate, and you must notify us of any changes to
                such personal information.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                Information automatically collected
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                In Short: Some information — such as your Internet Protocol (IP)
                address and/or browser and device characteristics — is collected
                automatically when you visit our Services.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                We automatically collect certain information when you visit,
                use, or navigate the Services. This information does not reveal
                your specific identity (like your name or contact information)
                but may include device and usage information, such as your IP
                address, browser and device characteristics, operating system,
                language preferences, referring URLs, device name, country,
                location, information about how and when you use our Services,
                and other technical information. This information is primarily
                needed to maintain the security and operation of our Services,
                and for our internal analytics and reporting purposes.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                Like many businesses, we also collect information through
                cookies and similar technologies. You can find out more about
                this in our Cookie Notice:{" "}
                <span>
                  <a
                    href="http://www.clearvote.io/cookies"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    http://www.clearvote.io/cookies
                  </a>
                </span>
                .
              </p>
              <p className={styles.servicesInfoDescItem}>
                The information we collect includes:
              </p>
              <ul>
                <li>
                  <p className={styles.servicesInfoText}>
                    Log and Usage Data. Log and usage data is service-related,
                    diagnostic, usage, and performance information our servers
                    automatically collect when you access or use our Services
                    and which we record in log files. Depending on how you
                    interact with us, this log data may include your IP address,
                    device information, browser type, and settings and
                    information about your activity in the Services (such as the
                    date/time stamps associated with your usage, pages and files
                    viewed, searches, and other actions you take such as which
                    features you use), device event information (such as system
                    activity, error reports (sometimes called "crash dumps"),
                    and hardware settings).
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Device Data. We collect device data such as information
                    about your computer, phone, tablet, or other device you use
                    to access the Services. Depending on the device used, this
                    device data may include information such as your IP address
                    (or proxy server), device and application identification
                    numbers, location, browser type, hardware model, Internet
                    service provider and/or mobile carrier, operating system,
                    and system configuration information.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Location Data. We collect location data such as information
                    about your device's location, which can be either precise or
                    imprecise. How much information we collect depends on the
                    type and settings of the device you use to access the
                    Services. For example, we may use GPS and other technologies
                    to collect geolocation data that tells us your current
                    location (based on your IP address). You can opt out of
                    allowing us to collect this information either by refusing
                    access to the information or by disabling your Location
                    setting on your device. However, if you choose to opt out,
                    you may not be able to use certain aspects of the Services.
                  </p>
                </li>
              </ul>
              <p className={styles.servicesInfoDescItemSecond}>
                Information collected from other sources
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                In Short: We may collect limited data from public databases,
                marketing partners, social media platforms, and other outside
                sources.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                In order to enhance our ability to provide relevant marketing,
                offers, and services to you and update our records, we may
                obtain information about you from other sources, such as public
                databases, joint marketing partners, affiliate programs, data
                providers, social media platforms, and from other third parties.
                This information includes mailing addresses, job titles, email
                addresses, phone numbers, intent data (or user behavior data),
                Internet Protocol (IP) addresses, social media profiles, social
                media URLs, and custom profiles, for purposes of targeted
                advertising and event promotion. If you interact with us on a
                social media platform using your social media account (e.g.,
                Facebook or Twitter), we receive personal information about you
                such as your name, email address, and gender. Any personal
                information that we collect from your social media account
                depends on your social media account's privacy settings.
              </p>
            </div>
            {/*  */}
            <div className={styles.servicesInfoWrapItem}>
              <h3>2. HOW DO WE PROCESS YOUR INFORMATION?</h3>

              <p className={styles.servicesInfoDescItemSecond}>
                In Short: We process your information to provide, improve, and
                administer our Services, communicate with you, for security and
                fraud prevention, and to comply with law. We may also process
                your information for other purposes with your consent.
              </p>
              <p className={styles.servicesInfoDescItem}>
                We process your personal information for a variety of reasons,
                depending on how you interact with our Services, including:
              </p>
              <ul>
                <li>
                  <p className={styles.servicesInfoText}>
                    To facilitate account creation and authentication and
                    otherwise manage user accounts. We may process your
                    information so you can create and log in to your account, as
                    well as keep your account in working order.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    To deliver and facilitate delivery of services to the user.
                    We may process your information to provide you with the
                    requested service.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    To respond to user inquiries/offer support to users. We may
                    process your information to respond to your inquiries and
                    solve any potential issues you might have with the requested
                    service.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    To send administrative information to you. We may process
                    your information to send you details about our products and
                    services, changes to our terms and policies, and other
                    similar information.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    To fulfill and manage your orders. We may process your
                    information to fulfill and manage your orders, payments,
                    returns, and exchanges made through the Services.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    To enable user-to-user communications. We may process your
                    information if you choose to use any of our offerings that
                    allow for communication with another user.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    To request feedback. We may process your information when
                    necessary to request feedback and to contact you about your
                    use of our Services.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    To send you marketing and promotional communications. We may
                    process the personal information you send to us for our
                    marketing purposes, if this is in accordance with your
                    marketing preferences. You can opt out of our marketing
                    emails at any time. For more information, see "{" "}
                    <span>
                      <a
                        href="https://app.termly.io/dashboard/website/fc69ce0f-1c21-4e1c-966b-d21f83bbdb67/privacy-policy#privacyrights"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        WHAT ARE YOUR PRIVACY RIGHTS?
                      </a>
                    </span>
                    " below.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    To deliver targeted advertising to you. We may process your
                    information to develop and display personalized content and
                    advertising tailored to your interests, location, and more.
                    For more information see our Cookie Notice:
                    <span>
                      <a
                        href="http://www.clearvote.io/cookies"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        http://www.clearvote.io/cookies
                      </a>
                    </span>
                    .
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    To protect our Services. We may process your information as
                    part of our efforts to keep our Services safe and secure,
                    including fraud monitoring and prevention.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    To identify usage trends. We may process information about
                    how you use our Services to better understand how they are
                    being used so we can improve them.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    To determine the effectiveness of our marketing and
                    promotional campaigns. We may process your information to
                    better understand how to provide marketing and promotional
                    campaigns that are most relevant to you.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    To save or protect an individual's vital interest. We may
                    process your information when necessary to save or protect
                    an individual’s vital interest, such as to prevent harm.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Provide & Redeem Rewards. ClearVote will provide rewards (As
                    ClearVote points) to eligible users after they vote
                  </p>
                </li>
              </ul>
            </div>
            {/*  */}

            <div className={styles.servicesInfoWrapItem}>
              <h3>
                3. WHAT LEGAL BASES DO WE RELY ON TO PROCESS YOUR INFORMATION?
              </h3>

              <p className={styles.servicesInfoDescItemSecond}>
                In Short: We only process your personal information when we
                believe it is necessary and we have a valid legal reason (i.e.,
                legal basis) to do so under applicable law, like with your
                consent, to comply with laws, to provide you with services to
                enter into or fulfill our contractual obligations, to protect
                your rights, or to fulfill our legitimate business interests.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                If you are located in the EU or UK, this section applies to you.
              </p>
              <p className={styles.servicesInfoDescItem}>
                The General Data Protection Regulation (GDPR) and UK GDPR
                require us to explain the valid legal bases we rely on in order
                to process your personal information. As such, we may rely on
                the following legal bases to process your personal information:
              </p>
              <ul>
                <li>
                  <p className={styles.servicesInfoText}>
                    Consent. We may process your information if you have given
                    us permission (i.e., consent) to use your personal
                    information for a specific purpose. You can withdraw your
                    consent at any time. Learn more about{" "}
                    <span>
                      <a
                        href="https://app.termly.io/dashboard/website/fc69ce0f-1c21-4e1c-966b-d21f83bbdb67/privacy-policy#withdrawconsent"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        withdrawing your consent
                      </a>
                    </span>{" "}
                    .
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Performance of a Contract. We may process your personal
                    information when we believe it is necessary to fulfill our
                    contractual obligations to you, including providing our
                    Services or at your request prior to entering into a
                    contract with you.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Legitimate Interests. We may process your information when
                    we believe it is reasonably necessary to achieve our
                    legitimate business interests and those interests do not
                    outweigh your interests and fundamental rights and freedoms.
                    For example, we may process your personal information for
                    some of the purposes described in order to:
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Send users information about special offers and discounts on
                    our products and services
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Develop and display personalized and relevant advertising
                    content for our users
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Analyze how our Services are used so we can improve them to
                    engage and retain users
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Support our marketing activities
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Diagnose problems and/or prevent fraudulent activities
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Understand how our users use our products and services so we
                    can improve user experience
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Legal Obligations. We may process your information where we
                    believe it is necessary for compliance with our legal
                    obligations, such as to cooperate with a law enforcement
                    body or regulatory agency, exercise or defend our legal
                    rights, or disclose your information as evidence in
                    litigation in which we are involved.
                  </p>
                </li>
                <div className={styles.servicesInfoSpace}></div>
                <li>
                  <p className={styles.servicesInfoText}>
                    Vital Interests. We may process your information where we
                    believe it is necessary to protect your vital interests or
                    the vital interests of a third party, such as situations
                    involving potential threats to the safety of any person.
                  </p>
                </li>
                <div className={styles.servicesInfoSpace}></div>
              </ul>

              <p className={styles.servicesInfoDescItemSecond}>
                If you are located in Canada, this section applies to you.
              </p>

              <p className={styles.servicesInfoDescItemSecond}>
                We may process your information if you have given us specific
                permission (i.e., express consent) to use your personal
                information for a specific purpose, or in situations where your
                permission can be inferred (i.e., implied consent). You can
                <span>
                  <a
                    href="https://app.termly.io/dashboard/website/fc69ce0f-1c21-4e1c-966b-d21f83bbdb67/privacy-policy#withdrawconsent"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    withdraw your consent
                  </a>
                </span>
                at any time.
              </p>
              <p className={styles.servicesInfoDescItem}>
                In some exceptional cases, we may be legally permitted under
                applicable law to process your information without your consent,
                including, for example:
              </p>
              <ul>
                <li>
                  <p className={styles.servicesInfoText}>
                    If collection is clearly in the interests of an individual
                    and consent cannot be obtained in a timely way
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    For investigations and fraud detection and prevention
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    For business transactions provided certain conditions are
                    met
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    If it is contained in a witness statement and the collection
                    is necessary to assess, process, or settle an insurance
                    claim
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    For identifying injured, ill, or deceased persons and
                    communicating with next of kin
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    If we have reasonable grounds to believe an individual has
                    been, is, or may be victim of financial abuse
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    If it is reasonable to expect collection and use with
                    consent would compromise the availability or the accuracy of
                    the information and the collection is reasonable for
                    purposes related to investigating a breach of an agreement
                    or a contravention of the laws of Canada or a province
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    If disclosure is required to comply with a subpoena,
                    warrant, court order, or rules of the court relating to the
                    production of records
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    If it was produced by an individual in the course of their
                    employment, business, or profession and the collection is
                    consistent with the purposes for which the information was
                    produced
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    If the collection is solely for journalistic, artistic, or
                    literary purposes
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    If the information is publicly available and is specified by
                    the regulations
                  </p>
                </li>
              </ul>
            </div>
            {/*  */}
            <div className={styles.servicesInfoWrapItem}>
              <h3>
                4. WHEN AND WITH WHOM DO WE SHARE YOUR PERSONAL INFORMATION?
              </h3>

              <p className={styles.servicesInfoDescItemSecond}>
                In Short: We may share information in specific situations
                described in this section and/or with the following categories
                of third parties.
              </p>

              <p className={styles.servicesInfoDescItem}>
                Vendors, Consultants, and Other Third-Party Service Providers.
                We may share your data with third-party vendors, service
                providers, contractors, or agents ("third parties") who perform
                services for us or on our behalf and require access to such
                information to do that work. We have contracts in place with our
                third parties, which are designed to help safeguard your
                personal information. This means that they cannot do anything
                with your personal information unless we have instructed them to
                do it. They will also not share your personal information with
                any organization apart from us. They also commit to protect the
                data they hold on our behalf and to retain it for the period we
                instruct. The categories of third parties we may share personal
                information with are as follows:
              </p>
              <ul>
                <li>
                  <p className={styles.servicesInfoText}>
                    Finance & Accounting Tools
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Website Hosting Service Providers
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Cloud Computing Services
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Communication & Collaboration Tools
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Data Analytics Services
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Performance Monitoring Tools
                  </p>
                </li>
                <div className={styles.servicesInfoSpace}></div>
              </ul>
              <p className={styles.servicesInfoDescItem}>
                We also may need to share your personal information in the
                following situations:
              </p>
              <ul>
                <li>
                  <p className={styles.servicesInfoText}>
                    Business Transfers. We may share or transfer your
                    information in connection with, or during negotiations of,
                    any merger, sale of company assets, financing, or
                    acquisition of all or a portion of our business to another
                    company.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Affiliates. We may share your information with our
                    affiliates, in which case we will require those affiliates
                    to honor this privacy notice. Affiliates include our parent
                    company and any subsidiaries, joint venture partners, or
                    other companies that we control or that are under common
                    control with us.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Business Partners. We may share your information with our
                    business partners to offer you certain products, services,
                    or promotions.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Offer Wall. Our application(s) may display a third-party
                    hosted "offer wall." Such an offer wall allows third-party
                    advertisers to offer virtual currency, gifts, or other items
                    to users in return for the acceptance and completion of an
                    advertisement offer. Such an offer wall may appear in our
                    application(s) and be displayed to you based on certain
                    data, such as your geographic area or demographic
                    information. When you click on an offer wall, you will be
                    brought to an external website belonging to other persons
                    and will leave our application(s). A unique identifier, such
                    as your user ID, will be shared with the offer wall provider
                    in order to prevent fraud and properly credit your account
                    with the relevant reward.
                  </p>
                </li>
                <div className={styles.servicesInfoSpace}></div>
              </ul>
            </div>
            {/*  */}
            <div className={styles.servicesInfoWrapItem}>
              <h3>5. DO WE USE COOKIES AND OTHER TRACKING TECHNOLOGIES?</h3>

              <p className={styles.servicesInfoDescItemSecond}>
                In Short: We may use cookies and other tracking technologies to
                collect and store your information.
              </p>

              <p className={styles.servicesInfoDescItem}>
                We may use cookies and similar tracking technologies (like web
                beacons and pixels) to access or store information. Specific
                information about how we use such technologies and how you can
                refuse certain cookies is set out in our Cookie Notice:
                <span>
                  <a
                    href="http://www.clearvote.io/cookies"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    http://www.clearvote.io/cookies
                  </a>
                </span>
                .
              </p>
            </div>
            {/*  */}

            <div className={styles.servicesInfoWrapItem}>
              <h3>6. HOW DO WE HANDLE YOUR SOCIAL LOGINS?</h3>

              <p className={styles.servicesInfoDescItemSecond}>
                In Short: If you choose to register or log in to our Services
                using a social media account, we may have access to certain
                information about you.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                Our Services offer you the ability to register and log in using
                your third-party social media account details (like your
                Facebook or Twitter logins). Where you choose to do this, we
                will receive certain profile information about you from your
                social media provider. The profile information we receive may
                vary depending on the social media provider concerned, but will
                often include your name, email address, friends list, and
                profile picture, as well as other information you choose to make
                public on such a social media platform.
              </p>

              <p className={styles.servicesInfoDescItem}>
                We will use the information we receive only for the purposes
                that are described in this privacy notice or that are otherwise
                made clear to you on the relevant Services. Please note that we
                do not control, and are not responsible for, other uses of your
                personal information by your third-party social media provider.
                We recommend that you review their privacy notice to understand
                how they collect, use, and share your personal information, and
                how you can set your privacy preferences on their sites and
                apps.
              </p>
            </div>
            {/*  */}
            <div className={styles.servicesInfoWrapItem}>
              <h3>7. HOW LONG DO WE KEEP YOUR INFORMATION?</h3>

              <p className={styles.servicesInfoDescItemSecond}>
                In Short: We keep your information for as long as necessary to
                fulfill the purposes outlined in this privacy notice unless
                otherwise required by law.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                We will only keep your personal information for as long as it is
                necessary for the purposes set out in this privacy notice,
                unless a longer retention period is required or permitted by law
                (such as tax, accounting, or other legal requirements). No
                purpose in this notice will require us keeping your personal
                information for longer than the period of time in which users
                have an account with us.
              </p>

              <p className={styles.servicesInfoDescItem}>
                When we have no ongoing legitimate business need to process your
                personal information, we will either delete or anonymize such
                information, or, if this is not possible (for example, because
                your personal information has been stored in backup archives),
                then we will securely store your personal information and
                isolate it from any further processing until deletion is
                possible.
              </p>
            </div>
            {/*  */}
            <div className={styles.servicesInfoWrapItem}>
              <h3>8. HOW DO WE KEEP YOUR INFORMATION SAFE?</h3>

              <p className={styles.servicesInfoDescItemSecond}>
                In Short: We aim to protect your personal information through a
                system of organizational and technical security measures.
              </p>

              <p className={styles.servicesInfoDescItem}>
                We have implemented appropriate and reasonable technical and
                organizational security measures designed to protect the
                security of any personal information we process. However,
                despite our safeguards and efforts to secure your information,
                no electronic transmission over the Internet or information
                storage technology can be guaranteed to be 100% secure, so we
                cannot promise or guarantee that hackers, cybercriminals, or
                other unauthorized third parties will not be able to defeat our
                security and improperly collect, access, steal, or modify your
                information. Although we will do our best to protect your
                personal information, transmission of personal information to
                and from our Services is at your own risk. You should only
                access the Services within a secure environment.
              </p>
            </div>

            {/*  */}
            <div className={styles.servicesInfoWrapItem}>
              <h3>9. DO WE COLLECT INFORMATION FROM MINORS?</h3>

              <p className={styles.servicesInfoDescItemSecond}>
                In Short: We do not knowingly collect data from or market to
                children under 18 years of age.
              </p>

              <p className={styles.servicesInfoDescItem}>
                {specifikTextSecond}
                <Link
                  className={styles.servicesInfoDescItemEmail}
                  to="mailto:info@clearvote.io"
                >
                  info@clearvote.io
                </Link>
              </p>
            </div>
            {/*  */}
            <div className={styles.servicesInfoWrapItem}>
              <h3>10. WHAT ARE YOUR PRIVACY RIGHTS?</h3>

              <p className={styles.servicesInfoDescItemSecond}>
                In Short: In some regions, such as the European Economic Area
                (EEA), United Kingdom (UK), and Canada, you have rights that
                allow you greater access to and control over your personal
                information. You may review, change, or terminate your account
                at any time.
              </p>

              <p className={styles.servicesInfoDescItemSecond}>
                In some regions (like the EEA, UK, and Canada), you have certain
                rights under applicable data protection laws. These may include
                the right (i) to request access and obtain a copy of your
                personal information, (ii) to request rectification or erasure;
                (iii) to restrict the processing of your personal information;
                and (iv) if applicable, to data portability. In certain
                circumstances, you may also have the right to object to the
                processing of your personal information. You can make such a
                request by contacting us by using the contact details provided
                in the section "
                <span>
                  <a
                    href="https://app.termly.io/dashboard/website/fc69ce0f-1c21-4e1c-966b-d21f83bbdb67/privacy-policy#contact"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    HOW CAN YOU CONTACT US ABOUT THIS NOTICE?
                  </a>
                </span>
                " below.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                We will consider and act upon any request in accordance with
                applicable data protection laws.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                If you are located in the EEA or UK and you believe we are
                unlawfully processing your personal information, you also have
                the right to complain to your{" "}
                <span>
                  <a
                    href="https://ec.europa.eu/justice/data-protection/bodies/authorities/index_en.htm"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Member State data protection authority
                  </a>
                </span>
                or{" "}
                <span>
                  <a
                    href="https://ico.org.uk/make-a-complaint/data-protection-complaints/data-protection-complaints/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    UK data protection authority
                  </a>
                </span>
                .
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                If you are located in Switzerland, you may contact the{" "}
                <span>
                  <a
                    href="https://www.edoeb.admin.ch/edoeb/en/home.html"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Federal Data Protection and Information Commissioner
                  </a>
                </span>
                .
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                Withdrawing your consent: If we are relying on your consent to
                process your personal information, which may be express and/or
                implied consent depending on the applicable law, you have the
                right to withdraw your consent at any time. You can withdraw
                your consent at any time by contacting us by using the contact
                details provided in the section "
                <span>
                  <a
                    href="https://app.termly.io/dashboard/website/fc69ce0f-1c21-4e1c-966b-d21f83bbdb67/privacy-policy#contact"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    HOW CAN YOU CONTACT US ABOUT THIS NOTICE?
                  </a>
                </span>
                " below.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                However, please note that this will not affect the lawfulness of
                the processing before its withdrawal nor, when applicable law
                allows, will it affect the processing of your personal
                information conducted in reliance on lawful processing grounds
                other than consent.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                Opting out of marketing and promotional communications: You can
                unsubscribe from our marketing and promotional communications at
                any time by clicking on the unsubscribe link in the emails that
                we send, replying "STOP" or "UNSUBSCRIBE" to the SMS messages
                that we send, or by contacting us using the details provided in
                the section "
                <span>
                  <a
                    href="https://app.termly.io/dashboard/website/fc69ce0f-1c21-4e1c-966b-d21f83bbdb67/privacy-policy#contact"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    HOW CAN YOU CONTACT US ABOUT THIS NOTICE?
                  </a>
                </span>
                " below. You will then be removed from the marketing lists.
                However, we may still communicate with you — for example, to
                send you service-related messages that are necessary for the
                administration and use of your account, to respond to service
                requests, or for other non-marketing purposes.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                Account Information
              </p>
              <p className={styles.servicesInfoDescItem}>
                If you would at any time like to review or change the
                information in your account or terminate your account, you can:
              </p>
              <ul>
                <li>
                  <p className={styles.servicesInfoText}>
                    Log in to your account settings and update your user
                    account.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Contact us using the contact information provided.
                  </p>
                </li>
              </ul>
              <p className={styles.servicesInfoDescItemSecond}>
                Upon your request to terminate your account, we will deactivate
                or delete your account and information from our active
                databases. However, we may retain some information in our files
                to prevent fraud, troubleshoot problems, assist with any
                investigations, enforce our legal terms and/or comply with
                applicable legal requirements.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                Cookies and similar technologies: Most Web browsers are set to
                accept cookies by default. If you prefer, you can usually choose
                to set your browser to remove cookies and to reject cookies. If
                you choose to remove cookies or reject cookies, this could
                affect certain features or services of our Services. You may
                also{" "}
                <span>
                  <a
                    href="http://www.aboutads.info/choices/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    opt out of interest-based advertising by advertisers
                  </a>
                </span>
                on our Services. For further information, please see our Cookie
                Notice:{" "}
                <span>
                  <a
                    href="http://www.clearvote.io/cookies"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    http://www.clearvote.io/cookies
                  </a>
                </span>
                .
              </p>
              <p className={styles.servicesInfoDescItem}>
                If you have questions or comments about your privacy rights, you
                may email us at info@clearvote.io.
              </p>
            </div>
            {/*  */}
            <div className={styles.servicesInfoWrapItem}>
              <h3>11. CONTROLS FOR DO-NOT-TRACK FEATURES</h3>

              <p className={styles.servicesInfoDescItem}>
                Most web browsers and some mobile operating systems and mobile
                applications include a Do-Not-Track ("DNT") feature or setting
                you can activate to signal your privacy preference not to have
                data about your online browsing activities monitored and
                collected. At this stage no uniform technology standard for
                recognizing and implementing DNT signals has been finalized. As
                such, we do not currently respond to DNT browser signals or any
                other mechanism that automatically communicates your choice not
                to be tracked online. If a standard for online tracking is
                adopted that we must follow in the future, we will inform you
                about that practice in a revised version of this privacy notice.
              </p>
            </div>
            {/*  */}

            <div className={styles.servicesInfoWrapItem}>
              <h3>12. DO CALIFORNIA RESIDENTS HAVE SPECIFIC PRIVACY RIGHTS?</h3>
              <p className={styles.servicesInfoDescItemSecond}>
                In Short: Yes, if you are a resident of California, you are
                granted specific rights regarding access to your personal
                information.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                California Civil Code Section 1798.83, also known as the "Shine
                The Light" law, permits our users who are California residents
                to request and obtain from us, once a year and free of charge,
                information about categories of personal information (if any) we
                disclosed to third parties for direct marketing purposes and the
                names and addresses of all third parties with which we shared
                personal information in the immediately preceding calendar year.
                If you are a California resident and would like to make such a
                request, please submit your request in writing to us using the
                contact information provided below.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                If you are under 18 years of age, reside in California, and have
                a registered account with Services, you have the right to
                request removal of unwanted data that you publicly post on the
                Services. To request removal of such data, please contact us
                using the contact information provided below and include the
                email address associated with your account and a statement that
                you reside in California. We will make sure the data is not
                publicly displayed on the Services, but please be aware that the
                data may not be completely or comprehensively removed from all
                our systems (e.g., backups, etc.).
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                CCPA Privacy Notice
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                The California Code of Regulations defines a "resident" as:
              </p>
              <p className={styles.servicesInfoDescItem}>
                (1) every individual who is in the State of California for other
                than a temporary or transitory purpose and
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                (2) every individual who is domiciled in the State of California
                who is outside the State of California for a temporary or
                transitory purpose
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                All other individuals are defined as "non-residents."
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                If this definition of "resident" applies to you, we must adhere
                to certain rights and obligations regarding your personal
                information.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                What categories of personal information do we collect?
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                We have collected the following categories of personal
                information in the past twelve (12) months:
              </p>
              <p className={styles.servicesInfoDescItem}>Category</p>
              <p className={styles.servicesInfoDescItem}>Examples</p>
              <p className={styles.servicesInfoDescItem}>Collected</p>
              <p className={styles.servicesInfoDescItem}>A. Identifiers</p>
              <p className={styles.servicesInfoDescItemSecond}>
                Contact details, such as real name, alias, postal address,
                telephone or mobile contact number, unique personal identifier,
                online identifier, Internet Protocol address, email address, and
                account name
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                NO
                <br /> B. Personal information categories listed in the
                California Customer Records statute
                <br /> Name, contact information, education, employment,
                employment history, and financial information
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                NO
                <br /> C. Protected classification characteristics under
                California or federal law
                <br /> Gender and date of birth
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                NO
                <br /> D. Commercial information
                <br /> Transaction information, purchase history, financial
                details, and payment information
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                NO
                <br /> E. Biometric information
                <br /> Fingerprints and voiceprints
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                NO
                <br /> F. Internet or other similar network activity
                <br /> Browsing history, search history, online behavior,
                interest data, and interactions with our and other websites,
                applications, systems, and advertisements
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                NO
                <br /> G. Geolocation data
                <br /> Device location
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                NO
                <br /> H. Audio, electronic, visual, thermal, olfactory, or
                similar information
                <br /> Images and audio, video or call recordings created in
                connection with our business activities
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                NO
                <br /> I. Professional or employment-related information
                <br /> Business contact details in order to provide you our
                Services at a business level or job title, work history, and
                professional qualifications if you apply for a job with us
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                NO
                <br /> J. Education Information
                <br /> Student records and directory information
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                NO
                <br /> K. Inferences drawn from other personal information
                <br /> {specificTextThird}
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                NO
                <br /> L. Sensitive Personal Information
                <br /> Account login information
              </p>
              <p className={styles.servicesInfoDescItemSecond}>YES</p>
              <p className={styles.servicesInfoDescItem}>
                We will use and retain the collected personal information as
                needed to provide the Services or for:
              </p>
              <ul>
                <li>
                  <p className={styles.servicesInfoText}>
                    Category L - As long as the user has an account with us
                  </p>
                </li>
              </ul>
              <p className={styles.servicesInfoDescItemSecond}>
                Category L information may be used, or disclosed to a service
                provider or contractor, for additional, specified purposes. You
                have the right to limit the use or disclosure of your sensitive
                personal information.
              </p>
              <p className={styles.servicesInfoDescItem}>
                We may also collect other personal information outside of these
                categories through instances where you interact with us in
                person, online, or by phone or mail in the context of:
              </p>
              <ul>
                <li>
                  <p className={styles.servicesInfoText}>
                    Receiving help through our customer support channels;
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Participation in customer surveys or contests; and
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Facilitation in the delivery of our Services and to respond
                    to your inquiries.
                  </p>
                </li>
              </ul>
              <p className={styles.servicesInfoDescItemSecond}>
                How do we use and share your personal information?
              </p>
              <p className={styles.servicesInfoDescItem}>
                ClearVote OÜ collects and shares your personal information
                through:
              </p>
              <ul>
                <li>
                  <p className={styles.servicesInfoText}>
                    Targeting cookies/Marketing cookies
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Social media cookies
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>Beacons/Pixels/Tags</p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Click redirects: __________.
                  </p>
                </li>
              </ul>
              <p className={styles.servicesInfoDescItemSecond}>
                More information about our data collection and sharing practices
                can be found in this privacy notice and our Cookie Notice:
                <span>
                  <a
                    href="http://www.clearvote.io/cookies"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    http://www.clearvote.io/cookies
                  </a>
                </span>
                .
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                You may contact us by email at info@clearvote.io, or by
                referring to the contact details at the bottom of this document.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                If you are using an authorized agent to exercise your right to
                opt out we may deny a request if the authorized agent does not
                submit proof that they have been validly authorized to act on
                your behalf.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                Will your information be shared with anyone else?
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                We may disclose your personal information with our service
                providers pursuant to a written contract between us and each
                service provider. Each service provider is a for-profit entity
                that processes the information on our behalf, following the same
                strict privacy protection obligations mandated by the CCPA.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                We may use your personal information for our own business
                purposes, such as for undertaking internal research for
                technological development and demonstration. This is not
                considered to be "selling" of your personal information.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                ClearVote OÜ has not sold or shared any personal information to
                third parties for a business or commercial purpose in the
                preceding twelve (12) months. ClearVote OÜ has disclosed the
                following categories of personal information to third parties
                for a business or commercial purpose in the preceding twelve
                (12) months: The categories of third parties to whom we
                disclosed personal information for a business or commercial
                purpose can be found under "
                <span>
                  <a
                    href="https://app.termly.io/dashboard/website/fc69ce0f-1c21-4e1c-966b-d21f83bbdb67/privacy-policy#whoshare"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WHEN AND WITH WHOM DO WE SHARE YOUR PERSONAL INFORMATION?
                  </a>
                </span>
                ".
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                Your rights with respect to your personal data
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                Right to request deletion of the data — Request to delete
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                You can ask for the deletion of your personal information. If
                you ask us to delete your personal information, we will respect
                your request and delete your personal information, subject to
                certain exceptions provided by law, such as (but not limited to)
                the exercise by another consumer of his or her right to free
                speech, our compliance requirements resulting from a legal
                obligation, or any processing that may be required to protect
                against illegal activities.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                Right to be informed — Request to know
              </p>
              <p className={styles.servicesInfoDescItem}>
                Depending on the circumstances, you have a right to know:
              </p>
              <ul>
                <li>
                  <p className={styles.servicesInfoText}>
                    whether we collect and use your personal information;
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    the categories of personal information that we collect;
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    the purposes for which the collected personal information is
                    used;
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    whether we sell or share personal information to third
                    parties;
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    the categories of personal information that we sold, shared,
                    or disclosed for a business purpose;
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    the categories of third parties to whom the personal
                    information was sold, shared, or disclosed for a business
                    purpose;
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    the business or commercial purpose for collecting, selling,
                    or sharing personal information; and
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    the specific pieces of personal information we collected
                    about you.
                  </p>
                </li>
              </ul>
              <p className={styles.servicesInfoDescItemSecond}>
                In accordance with applicable law, we are not obligated to
                provide or delete consumer information that is de-identified in
                response to a consumer request or to re-identify individual data
                to verify a consumer request.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                Right to Non-Discrimination for the Exercise of a Consumer’s
                Privacy Rights
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                We will not discriminate against you if you exercise your
                privacy rights.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                Right to Limit Use and Disclosure of Sensitive Personal
                Information
              </p>

              <p className={styles.servicesInfoDescItem}>
                If the business collects any of the following:
              </p>
              <ul>
                <li>
                  <p className={styles.servicesInfoText}>
                    social security information, drivers' licenses, state ID
                    cards, passport numbers
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    account login information
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    credit card numbers, financial account information, or
                    credentials allowing access to such accounts
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>precise geolocation</p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    racial or ethnic origin, religious or philosophical beliefs,
                    union membership
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    the contents of email and text, unless the business is the
                    intended recipient of the communication
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    genetic data, biometric data, and health data
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    data concerning sexual orientation and sex life
                  </p>
                </li>
              </ul>
              <p className={styles.servicesInfoDescItemSecond}>
                you have the right to direct that business to limit its use of
                your sensitive personal information to that use which is
                necessary to perform the Services.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                Once a business receives your request, they are no longer
                allowed to use or disclose your sensitive personal information
                for any other purpose unless you provide consent for the use or
                disclosure of sensitive personal information for additional
                purposes.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                Please note that sensitive personal information that is
                collected or processed without the purpose of inferring
                characteristics about a consumer is not covered by this right,
                as well as the publicly available information.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                To exercise your right to limit use and disclosure of sensitive
                personal information, please email{" "}
                <Link
                  className={styles.servicesInfoDescItemEmail}
                  to="mailto:info@clearvote.io"
                >
                  info@clearvote.io
                </Link>
                or submit a
                <span>
                  <a
                    href="https://app.termly.io/notify/f6ec963e-6edc-4c3a-af18-f0ce30d368c3"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    data subject access request
                  </a>
                </span>
                .
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                Verification process
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                Upon receiving your request, we will need to verify your
                identity to determine you are the same person about whom we have
                the information in our system. These verification efforts
                require us to ask you to provide information so that we can
                match it with information you have previously provided us. For
                instance, depending on the type of request you submit, we may
                ask you to provide certain information so that we can match the
                information you provide with the information we already have on
                file, or we may contact you through a communication method
                (e.g., phone or email) that you have previously provided to us.
                We may also use other verification methods as the circumstances
                dictate.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                We will only use personal information provided in your request
                to verify your identity or authority to make the request. To the
                extent possible, we will avoid requesting additional information
                from you for the purposes of verification. However, if we cannot
                verify your identity from the information already maintained by
                us, we may request that you provide additional information for
                the purposes of verifying your identity and for security or
                fraud-prevention purposes. We will delete such additionally
                provided information as soon as we finish verifying you.
              </p>
              <p className={styles.servicesInfoDescItem}>
                Other privacy rights
              </p>
              <ul>
                <li>
                  <p className={styles.servicesInfoText}>
                    You may object to the processing of your personal
                    information.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    You may request correction of your personal data if it is
                    incorrect or no longer relevant, or ask to restrict the
                    processing of the information.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    You can designate an authorized agent to make a request
                    under the CCPA on your behalf. We may deny a request from an
                    authorized agent that does not submit proof that they have
                    been validly authorized to act on your behalf in accordance
                    with the CCPA.
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    You may request to opt out from future selling or sharing of
                    your personal information to third parties. Upon receiving
                    an opt-out request, we will act upon the request as soon as
                    feasibly possible, but no later than fifteen (15) days from
                    the date of the request submission.
                  </p>
                </li>
              </ul>
              <p className={styles.servicesInfoDescItem}>
                To exercise these rights, you can contact us by email at
                <Link
                  className={styles.servicesInfoDescItemEmail}
                  to="mailto:info@clearvote.io"
                >
                  info@clearvote.io
                </Link>
                , or by referring to the contact details at the bottom of this
                document. If you have a complaint about how we handle your data,
                we would like to hear from you.
              </p>
            </div>
            {/*  */}
            <div className={styles.servicesInfoWrapItem}>
              <h3>13. DO VIRGINIA RESIDENTS HAVE SPECIFIC PRIVACY RIGHTS?</h3>

              <p className={styles.servicesInfoDescItemSecond}>
                In Short: Yes, if you are a resident of Virginia, you may be
                granted specific rights regarding access to and use of your
                personal information.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                Virginia CDPA Privacy Notice
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                Under the Virginia Consumer Data Protection Act (CDPA):
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                "Consumer" means a natural person who is a resident of the
                Commonwealth acting only in an individual or household context.
                It does not include a natural person acting in a commercial or
                employment context.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                "Personal data" means any information that is linked or
                reasonably linkable to an identified or identifiable natural
                person. "Personal data" does not include de-identified data or
                publicly available information.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                "Sale of personal data" means the exchange of personal data for
                monetary consideration.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                If this definition "consumer" applies to you, we must adhere to
                certain rights and obligations regarding your personal data.
              </p>

              <p className={styles.servicesInfoDescItem}>
                The information we collect, use, and disclose about you will
                vary depending on how you interact with ClearVote OÜ and our
                Services. To find out more, please visit the following links:
              </p>
              <ul>
                <li>
                  <p className={styles.servicesInfoText}>
                    <span>
                      <a
                        href="https://app.termly.io/dashboard/website/fc69ce0f-1c21-4e1c-966b-d21f83bbdb67/privacy-policy#infocollect"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Personal data we collect
                      </a>
                    </span>
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    <span>
                      <a
                        href="https://app.termly.io/dashboard/website/fc69ce0f-1c21-4e1c-966b-d21f83bbdb67/privacy-policy#infouse"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        How we use your personal data
                      </a>
                    </span>
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    <span>
                      <a
                        href="https://app.termly.io/dashboard/website/fc69ce0f-1c21-4e1c-966b-d21f83bbdb67/privacy-policy#whoshare"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        When and with whom we share your personal data
                      </a>
                    </span>
                  </p>
                </li>
              </ul>
              <p className={styles.servicesInfoDescItem}>
                Your rights with respect to your personal data
              </p>
              <ul>
                <li>
                  <p className={styles.servicesInfoText}>
                    Right to be informed whether or not we are processing your
                    personal data
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Right to access your personal data
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Right to correct inaccuracies in your personal data
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Right to request deletion of your personal data
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Right to obtain a copy of the personal data you previously
                    shared with us
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Right to opt out of the processing of your personal data if
                    it is used for targeted advertising, the sale of personal
                    data, or profiling in furtherance of decisions that produce
                    legal or similarly significant effects ("profiling")
                  </p>
                </li>
              </ul>
              <p className={styles.servicesInfoDescItemSecond}>
                ClearVote OÜ has not sold any personal data to third parties for
                business or commercial purposes. ClearVote OÜ will not sell
                personal data in the future belonging to website visitors,
                users, and other consumers.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                Exercise your rights provided under the Virginia CDPA
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                More information about our data collection and sharing practices
                can be found in this privacy notice and our Cookie Notice:
                <span>
                  <a
                    href="http://www.clearvote.io/cookies"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    http://www.clearvote.io/cookies
                  </a>
                </span>
                .
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                You may contact us by email at{" "}
                <Link
                  className={styles.servicesInfoDescItemEmail}
                  to="mailto:info@clearvote.io"
                >
                  info@clearvote.io
                </Link>
                , by submitting a{" "}
                <span>
                  <a
                    href="https://app.termly.io/notify/f6ec963e-6edc-4c3a-af18-f0ce30d368c3"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    data subject access request
                  </a>
                </span>
                , or by referring to the contact details at the bottom of this
                document.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                If you are using an authorized agent to exercise your rights, we
                may deny a request if the authorized agent does not submit proof
                that they have been validly authorized to act on your behalf.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                Verification process
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                We may request that you provide additional information
                reasonably necessary to verify you and your consumer's request.
                If you submit the request through an authorized agent, we may
                need to collect additional information to verify your identity
                before processing your request.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                Upon receiving your request, we will respond without undue
                delay, but in all cases, within forty-five (45) days of receipt.
                The response period may be extended once by forty-five (45)
                additional days when reasonably necessary. We will inform you of
                any such extension within the initial 45-day response period,
                together with the reason for the extension.
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                Right to appeal
              </p>

              <p className={styles.servicesInfoDescItem}>
                If we decline to take action regarding your request, we will
                inform you of our decision and reasoning behind it. If you wish
                to appeal our decision, please email us at{" "}
                <Link
                  className={styles.servicesInfoDescItemEmail}
                  to="mailto:info@clearvote.io"
                >
                  info@clearvote.io
                </Link>
                . Within sixty (60) days of receipt of an appeal, we will inform
                you in writing of any action taken or not taken in response to
                the appeal, including a written explanation of the reasons for
                the decisions. If your appeal if denied, you may contact the{" "}
                <span>
                  <a
                    href="https://www.oag.state.va.us/consumer-protection/index.php/file-a-complaint"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Attorney General to submit a complaint
                  </a>
                </span>
                .
              </p>
            </div>
            {/*  */}
            <div className={styles.servicesInfoWrapItem}>
              <h3>14. DO WE MAKE UPDATES TO THIS NOTICE?</h3>

              <p className={styles.servicesInfoDescItemSecond}>
                In Short: Yes, we will update this notice as necessary to stay
                compliant with relevant laws.
              </p>

              <p className={styles.servicesInfoDescItem}>
                We may update this privacy notice from time to time. The updated
                version will be indicated by an updated "Revised" date and the
                updated version will be effective as soon as it is accessible.
                If we make material changes to this privacy notice, we may
                notify you either by prominently posting a notice of such
                changes or by directly sending you a notification. We encourage
                you to review this privacy notice frequently to be informed of
                how we are protecting your information.
              </p>
            </div>
            {/*  */}
            <div className={styles.servicesInfoWrapItem}>
              <h3>15. HOW CAN YOU CONTACT US ABOUT THIS NOTICE?</h3>

              <p className={styles.servicesInfoDescItemSecond}>
                If you have questions or comments about this notice, you may
                email us at info@clearvote.io or contact us by post at:
              </p>

              <p className={styles.servicesInfoDescItem}>ClearVote OÜ</p>
              <p className={styles.servicesInfoDescItem}>
                Harju maakond, Tallinn, Kesklinna linnaosa, Pärnu mnt 139c,
                11317
              </p>
              <p className={styles.servicesInfoDescItem}>__________</p>
              <p className={styles.servicesInfoDescItemSecond}>Estonia</p>
            </div>
            {/*  */}
            <div className={styles.servicesInfoWrapItem}>
              <h3>
                16. HOW CAN YOU REVIEW, UPDATE, OR DELETE THE DATA WE COLLECT
                FROM YOU?
              </h3>

              <p className={styles.servicesInfoDescItem}>
                Based on the applicable laws of your country, you may have the
                right to request access to the personal information we collect
                from you, change that information, or delete it. To request to
                review, update, or delete your personal information, please fill
                out and submit a{" "}
                <span>
                  <a
                    href="https://app.termly.io/notify/f6ec963e-6edc-4c3a-af18-f0ce30d368c3"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    data subject access request
                  </a>
                </span>
                .
              </p>
              <p className={styles.servicesInfoDescItemSecond}>
                This privacy policy was created using Termly's{" "}
                <span>
                  <a
                    href="https://termly.io/products/privacy-policy-generator/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Privacy Policy Generator
                  </a>
                </span>
                .
              </p>
            </div>

            {/* ========================== */}

            {/* <div className={styles.servicesInfoWrapItem}>
              <h3>1. WHAT INFORMATION DO WE COLLECT?</h3>

              <p className={styles.servicesInfoDescItemSecond}>
                Personal information you disclose to us
              </p>

              <p className={styles.servicesInfoDescItem}>
                The information we collect includes:
              </p>
              <ul>
                <li>
                  <p className={styles.servicesInfoText}>
                    Log and Usage Data. Log and usage data is service-related,
                  </p>
                </li>
                <li>
                  <p className={styles.servicesInfoText}>
                    Log and Usage Data. Log and usage data is service-related,
                    <span>
                      <a
                        href="https://app.termly.io/dashboard/website/fc69ce0f-1c21-4e1c-966b-d21f83bbdb67/privacy-policy#privacyrights"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        WHAT ARE YOUR PRIVACY RIGHTS?
                      </a>
                    </span>
                  </p>
                </li>
                <div className={styles.servicesInfoSpace}></div>
              </ul>
            </div> */}
            {/* ===== */}
          </div>
        </div>
      </section>
    </motion.main>
  );
};

export default PrivacyPolicy;
