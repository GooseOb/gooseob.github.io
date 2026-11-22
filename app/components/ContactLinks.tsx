const links = [
	{ href: 'https://github.com/GooseOb', label: 'GitHub' },
	{ href: 'https://t.me/GooseOb', label: 'Telegram' },
	{ href: 'mailto:edvin.dulko1@gmail.com', label: 'Email' }
];

const ContactLinks = () => (
	<div className='mt-6 flex flex-wrap gap-2'>
		{links.map(({ href, label }) => (
			<a key={href} href={href} className='btn btn-secondary'>
				{label}
			</a>
		))}
	</div>
);

export default ContactLinks;
