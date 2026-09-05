import type { Metadata } from "next";
import { Kicker } from "@/components/Kicker";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Cookie Policy",
  description:
    "JCiTL's cookie policy explains how cookies are used on the website, the types of cookies enabled, and how users can manage their settings.",
  path: "/cookie-policy",
});

const policySections = [
  {
    title: "What are cookies and why do we use them",
    body:
      "Cookies are text files containing small amounts of information which is stored on Your computer device when You visit the Website and allow the Website to recognize Your device. The information collected allows Us to provide the Services and features on the Website that most likely meet Your needs, and to customize the Website to make Your experience safer and easier. They can also help to ensure that the advertisements You see on the Website are more relevant to You and Your interests. Cookies can help Us to analyze how You use Our Website and Services and also help Us in providing You with a seamless experience.",
  },
  {
    title: "What kind of cookies do we enable",
    items: [
      {
        label: "Essential Cookies",
        text:
          "These cookies enable core functionality such as security, verification of identity, provision of Services and network management. Without these cookies, the Services You have asked for cannot be provided and You cannot disable essential cookies. If You do not agree to the collection of such cookies, We would recommend You to stop using Our Website and the Services.",
      },
      {
        label: "Marketing Cookies",
        text:
          "These cookies are used to track advertising effectiveness to provide more relevant services and deliver better advertisements to suit Your interests. We may also utilize these cookies to limit the number of times You see an advertisement, and understand Your behavior after viewing an advertisement.",
      },
      {
        label: "Functional Cookies",
        text:
          "These cookies collect data to remember choices Users make, to improve and give a more personalized experience. These cookies generally allow Our Website to remember choices that You make during each session on the Website (including passwords, where applicable) and provide more enhanced personal features. These cookies also do not gather any information about You, that could be used for advertising or remembering where You have been on the internet outside of Our Website.",
      },
      {
        label: "Analytics Cookies",
        text:
          "These cookies help Us understand how visitors and Users interact with Our Website, discover errors and provide better overall analytics. These cookies do not collect information that can personally identify You.",
      },
    ],
  },
  {
    title: "Can you decline our cookies",
    items: [
      {
        label: "3.1",
        text:
          "You are always free to decline Our cookies, except for ‘Essential Cookies’, if Your browser permits, although in that case, You may not be able to use certain features or Services being provided on the Website.",
      },
      {
        label: "3.2",
        text:
          "You can adjust Your cookie settings through accessing Our cookie consent tracker present as a widget at the bottom of the Website. You can also choose to subsequently delete the cookies already collected by Us, from Your browser, if Your browser permits. You can also block future cookies from being placed on Your device and delete existing cookies through Your browser.",
      },
    ],
  },
  {
    title: "Governing law and jurisdiction",
    body:
      "This Cookie Policy and Your use of the Website shall be governed and construed in accordance with the laws of India. You agree to submit to the exclusive jurisdiction of Courts in (insert), India for any disputes arising from or in connection with this Cookie Policy.",
  },
  {
    title: "Changes to our cookie policy",
    body:
      "We reserve the right to amend this Cookie Policy from time to time to ensure that this Cookie Policy is consistent with any developments to the Website and Services, the way We use the cookies collected from You and/or any changes to the Applicable Laws. We will make available the updated Cookie Policy on the Website. You are advised to regularly check for updates and read the Cookie Policy that applies to Your access and use of the Website. The most updated version of the Cookie Policy can be accessed by You on Our Website, which will be hyperlinked at the bottom of the Website. You are encouraged to visit the Website from time to time to ensure that You are well informed of Our latest policies. Your communications, transactions and dealings on the Website shall be subject to the latest version of this Cookie Policy in force at the time.",
  },
  {
    title: "Queries regarding the cookies policy",
    body:
      "Please feel free to contact Us at info@jcitl.com regarding any questions on the Cookie Policy.",
  },
];

export default function CookiePolicyPage() {
  return (
    <main className="relative z-10">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Cookie Policy", path: "/cookie-policy" },
        ])}
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-4xl px-6 pb-20 pt-36 sm:pt-44 lg:px-8">
          <Kicker variant="section" className="text-fg">
            Legal
          </Kicker>
          <h1 className="mt-4 font-serif text-4xl text-fg sm:text-5xl lg:text-6xl">
            Cookie Policy
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted">
            This Cookie Policy explains how JCiTL uses cookies on the Website and how you can manage your preferences.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-20 lg:px-8">
        <div className="space-y-10 text-fg-muted">
          <p className="text-base leading-relaxed">
            This cookie policy (<strong className="text-fg">Cookie Policy</strong>) for the website <a href="https://jcitl.com/" className="text-fg underline decoration-from-font underline-offset-4 hover:text-accent">https://jcitl.com/</a> (<strong className="text-fg">Website</strong>), specifies the manner in which we collect and process Your information through cookies. This Cookie Policy does not apply to Personal Information that is collected by us in accordance with the terms and conditions under the Privacy Policy and is to be read harmoniously and in conjunction with Our Terms of Use and Privacy Policy.
          </p>

          <p className="text-base leading-relaxed">
            All capitalized terms used and not defined in this Cookie Policy shall have the meaning ascribed to them under the Privacy Policy and the Terms of Use.
          </p>

          <p className="text-base leading-relaxed">
            Please read the Cookie Policy carefully prior to using or registering on the Website or accessing any material, information or availing any Services through the Website. This Cookie Policy (i) is an electronic record under the Information Technology Act, 2000 read with rules and regulations made thereunder and is generated by a computer system, and (ii) will not require any physical, electronic, or digital signature.
          </p>

          {policySections.map((section) => (
            <div key={section.title}>
              <h2 className="font-serif text-2xl text-fg">{section.title}</h2>

              {section.body ? (
                <p className="mt-4 text-base leading-relaxed">{section.body}</p>
              ) : null}

              {section.items ? (
                <div className="mt-5 space-y-5">
                  {section.items.map((item) => (
                    <div key={item.label}>
                      <h3 className="text-base font-medium uppercase tracking-[0.12em] text-fg">{item.label}</h3>
                      <p className="mt-2 text-base leading-relaxed">{item.text}</p>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          ))}

          <div className="rounded-2xl border border-line bg-bg-elev/30 p-6">
            <p className="text-base leading-relaxed text-fg-muted">
              For any questions regarding this Cookie Policy, please contact us at <a href="mailto:info@jcitl.com" className="text-fg underline decoration-from-font underline-offset-4 hover:text-accent">info@jcitl.com</a>.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
