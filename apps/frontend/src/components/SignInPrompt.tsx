import type { ReactElement } from 'react';
import { SignInButton } from '@clerk/clerk-react';

export function SignInPrompt(): ReactElement {
  return (
    <section className="sign-in-prompt" aria-labelledby="sign-in-prompt-heading">
      <div>
        <span className="section-label">Sign in required</span>
        <h2 id="sign-in-prompt-heading">Sign in to add entries</h2>
        <p>Sign in to add an employee or organization role.</p>
      </div>
      <SignInButton mode="modal">
        <button type="button">Sign in</button>
      </SignInButton>
    </section>
  );
}