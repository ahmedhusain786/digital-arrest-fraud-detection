import { Header } from '@/components/layout/header';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const educationalContent = [
  {
    value: 'item-1',
    title: 'What is a Digital Arrest Scam?',
    content:
      'Scammers impersonate law enforcement or government officials. They create a sense of panic by claiming a warrant is out for your arrest due to a fictional crime (like tax evasion or money laundering). They then demand immediate payment via wire transfer, cryptocurrency, or gift cards to "settle" the case and avoid arrest. They often use spoofed caller IDs to appear legitimate.',
    prevention: [
      'Government agencies will never demand payment over the phone.',
      'Always verify claims by hanging up and calling the agency directly using an official number from their website.',
      'Never share personal or financial information based on an unsolicited call.',
    ],
  },
  {
    value: 'item-2',
    title: 'Understanding Phishing',
    content:
      'Phishing involves fraudulent emails, SMS (smishing), or websites designed to steal your personal information, such as passwords, credit card numbers, and social security numbers. These messages often look like they are from legitimate companies and create a sense of urgency to trick you into clicking a malicious link or downloading an attachment.',
    prevention: [
      'Check the sender\'s email address for misspellings or unusual domains.',
      'Hover over links before clicking to see the actual destination URL.',
      'Be wary of messages with urgent calls to action, threats, or grammatical errors.',
      'Enable two-factor authentication (2FA) on all your accounts.',
    ],
  },
  {
    value: 'item-3',
    title: 'How to Spot Deepfakes',
    content:
      'Deepfakes are AI-generated videos or audio clips that make people appear to say or do things they never did. Scammers use this for impersonation, asking for money while pretending to be a family member in distress, or creating fake endorsements. While they are becoming more sophisticated, there are still tell-tale signs.',
    prevention: [
      'Look for unnatural eye movements or lack of blinking.',
      'Check if the lip-syncing is perfectly matched with the audio.',
      'Notice any awkward head positioning or unnatural facial expressions.',
      'If a loved one calls with an urgent, unusual request for money, hang up and call them back on their known number.',
    ],
  },
    {
    value: 'item-4',
    title: 'Tech Support Scams',
    content:
      'In this scam, fraudsters pose as tech support agents from well-known companies like Microsoft or Apple. They might call you or use pop-up warnings on your computer claiming your device is infected with a virus. Their goal is to gain remote access to your computer to steal your personal information or charge you for unnecessary "repairs" or fake software.',
    prevention: [
      'Legitimate tech companies will not contact you unexpectedly about issues with your device.',
      'Never give an unknown person remote access to your computer.',
      'Do not click on pop-up warnings. Close them by shutting down your browser or your computer.',
    ],
  },
];

export default function EducationPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Educational Resources" />
      <main className="flex-1 p-4 md:p-8">
        <Card>
          <CardHeader>
            <CardTitle>Protect Yourself: Learn About Common Scams</CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {educationalContent.map((item) => (
                <AccordionItem value={item.value} key={item.value}>
                  <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                    {item.title}
                  </AccordionTrigger>
                  <AccordionContent className="space-y-4">
                    <p>{item.content}</p>
                    <h4 className="font-semibold">How to Prevent It:</h4>
                    <ul className="list-disc space-y-2 pl-5">
                      {item.prevention.map((tip, index) => (
                        <li key={index}>{tip}</li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
