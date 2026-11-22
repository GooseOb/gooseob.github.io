'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { Lang } from '@/lib/lang';
import dict from '@/content/dict.json';

type Props = {
	children: string;
	markdownStyleClassName?: string;
	lang?: Lang;
};

type Preview = { src: string; alt: string };

const Content = ({
	children,
	markdownStyleClassName = '',
	lang = 'en'
}: Props) => {
	const rootRef = useRef<HTMLDivElement>(null);
	const closeRef = useRef<HTMLButtonElement>(null);
	const previousFocus = useRef<HTMLElement | null>(null);
	const [preview, setPreview] = useState<Preview | null>(null);

	const openPreview = useCallback((target: HTMLImageElement) => {
		previousFocus.current = target;
		setPreview({
			src: target.currentSrc || target.getAttribute('src') || '',
			alt: target.getAttribute('alt') || ''
		});
	}, []);

	const closePreview = useCallback(() => {
		setPreview(null);
		previousFocus.current?.focus();
	}, []);

	useEffect(() => {
		const root = rootRef.current;
		if (!root) return;

		root
			.querySelectorAll<HTMLImageElement>('img:not(.tech-label)')
			.forEach((image) => {
				if (image.closest('a')) return;
				image.tabIndex = 0;
				image.setAttribute('role', 'button');
				image.setAttribute(
					'aria-label',
					image.alt
						? `${dict[lang].openImagePreview}: ${image.alt}`
						: dict[lang].openImagePreview
				);
			});

		const onClick = (event: MouseEvent) => {
			const target = event.target as HTMLElement;
			if (
				target.tagName !== 'IMG' ||
				target.classList.contains('tech-label') ||
				target.closest('a')
			)
				return;
			event.preventDefault();
			openPreview(target as HTMLImageElement);
		};
		const onKeyDown = (event: KeyboardEvent) => {
			const target = event.target as HTMLElement;
			if (
				target.tagName !== 'IMG' ||
				target.classList.contains('tech-label') ||
				target.closest('a')
			)
				return;
			if (event.key !== 'Enter' && event.key !== ' ') return;
			event.preventDefault();
			openPreview(target as HTMLImageElement);
		};

		root.addEventListener('click', onClick);
		root.addEventListener('keydown', onKeyDown);
		return () => {
			root.removeEventListener('click', onClick);
			root.removeEventListener('keydown', onKeyDown);
		};
	}, [lang, openPreview]);

	useEffect(() => {
		if (!preview) return;
		closeRef.current?.focus();
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				event.preventDefault();
				closePreview();
			}
			if (event.key === 'Tab') {
				event.preventDefault();
				closeRef.current?.focus();
			}
		};
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		document.addEventListener('keydown', onKeyDown);
		return () => {
			document.removeEventListener('keydown', onKeyDown);
			document.body.style.overflow = previousOverflow;
		};
	}, [preview, closePreview]);

	return (
		<>
			<div
				ref={rootRef}
				className={'w-full content-from-markdown ' + markdownStyleClassName}
				dangerouslySetInnerHTML={{ __html: children }}
			/>

			{preview && (
				<div
					role='dialog'
					aria-modal='true'
					aria-label={preview.alt || dict[lang].imagePreview}
					className='fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm'
					onClick={closePreview}
				>
					<button
						ref={closeRef}
						type='button'
						onClick={closePreview}
						aria-label={dict[lang].closeImagePreview}
						className='absolute top-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20'
					>
						<svg
							xmlns='http://www.w3.org/2000/svg'
							viewBox='0 0 24 24'
							fill='none'
							stroke='currentColor'
							strokeWidth='2'
							strokeLinecap='round'
							className='h-5 w-5'
							aria-hidden='true'
						>
							<path d='M6 6l12 12M18 6L6 18' />
						</svg>
					</button>
					{/* eslint-disable-next-line @next/next/no-img-element */}
					<img
						src={preview.src}
						alt={preview.alt}
						className='max-h-[calc(100dvh-6rem)] max-w-full rounded-lg object-contain shadow-2xl'
						onClick={(event) => event.stopPropagation()}
					/>
					{preview.alt && (
						<p className='absolute bottom-4 left-1/2 max-w-3xl -translate-x-1/2 text-center text-sm text-white/80'>
							{preview.alt}
						</p>
					)}
				</div>
			)}
		</>
	);
};

export default Content;
