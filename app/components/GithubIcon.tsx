import Image from 'next/image';

type Props = { repo: string };

const GithubIcon = ({ repo }: Props) => (
	<a href={repo} className='btn btn-secondary'>
		<Image
			src='/assets/github-mark.svg'
			alt=''
			width={16}
			height={16}
			className='h-4 w-4 dark:hidden'
		/>
		<Image
			src='/assets/github-mark-white.svg'
			alt=''
			width={16}
			height={16}
			className='hidden h-4 w-4 dark:block'
		/>
		<span>GitHub</span>
	</a>
);

export default GithubIcon;
