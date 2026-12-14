import React, { useState } from 'react';

function EmailBody({
  receiverName = 'Sir',
  senderName = 'Anonymous',
  salutation,
  regards,
  children,
}) {
  return (
    <div className="email-body">
      <div className="email-salutation">
        {salutation ?? <>Hi {receiverName},</>}
      </div>

      <div className="email-content">{children}</div>

      <div className="email-regards">
        {regards ?? (
          <>
            Regards,
            <br />
            {senderName}
          </>
        )}
      </div>
    </div>
  );
}

const Email = () => {
  const [receiverName, setReceiverName] = useState('Sir');
  const [senderName, setSenderName] = useState('Anonymous');

  return (
    <div>
      <div className="email-fields">
        <label>
          Receiver name
          <input
            type="text"
            onChange={(e) => setReceiverName(e.target.value)}
            placeholder="Receiver name"
          />
        </label>
        <label>
          Sender name
          <input
            type="text"
            onChange={(e) => setSenderName(e.target.value)}
            placeholder="Sender name"
          />
        </label>
      </div>

      <EmailBody receiverName={receiverName} senderName={senderName}>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
          quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
          consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
          cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
          proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
        </p>
      </EmailBody>
    </div>
  );
}

export { EmailBody };
export default Email;
