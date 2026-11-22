const EMAIL = 'edvin.dulko1@gmail.com';

const linkClassName =
	'text-slate-600 no-underline hover:text-purple-700 dark:text-zinc-400 dark:hover:text-purple-300';

const Footer = () => {
	const year = new Date().getFullYear();
	return (
		<footer className='border-t border-slate-200 bg-white text-slate-600 lg:col-span-2 lg:pl-[240px] dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400'>
			<ul className='mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-5 gap-y-1 px-4 py-4 text-center text-sm'>
				<li className='text-slate-500 dark:text-zinc-400'>
					© Edvin Dulko (GooseOb) {year}
				</li>
				<li>
					<a className={linkClassName} href='https://t.me/GooseOb'>
						Telegram
					</a>
				</li>
				<li>
					<a className={linkClassName} href={'mailto:' + EMAIL}>
						{EMAIL}
					</a>
				</li>
				<li>
					<a className={linkClassName} href='https://github.com/GooseOb'>
						GitHub
					</a>
				</li>
				<li>
					<a
						className={linkClassName}
						href='https://greasyfork.org/en/users/901750-gooseob'
					>
						Greasy Fork
					</a>
				</li>
			</ul>
		</footer>
	);
};

export default Footer;
