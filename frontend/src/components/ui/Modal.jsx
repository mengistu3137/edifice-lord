import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

export function Modal({
	isOpen,
	onClose,
	title,
	description,
	children,
	size = "md",
	footer,
}) {
	useEffect(() => {
		const handleKeyDown = (e) => {
			if (e.key === "Escape" && isOpen) onClose();
		};
		if (isOpen) {
			document.body.style.overflow = "hidden";
		} else {
			document.body.style.overflow = "unset";
		}
		window.addEventListener("keydown", handleKeyDown);
		return () => {
			window.removeEventListener("keydown", handleKeyDown);
			document.body.style.overflow = "unset";
		};
	}, [isOpen, onClose]);

	if (!isOpen) return null;

	const sizes = {
		sm: "max-w-md",
		md: "max-w-lg",
		lg: "max-w-2xl",
		xl: "max-w-4xl",
	};

	return createPortal(
		<div
			role="dialog"
			aria-modal="true"
			className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-4 overflow-y-auto bg-slate-900/50 backdrop-blur-xs"
		>
			{/* Clickable Backdrop */}
			<div
				className="fixed inset-0 -z-10"
				onClick={onClose}
				aria-hidden="true"
			/>

			{/* Modal Dialog Container with Strict Max Height */}
			<div
				className={`relative w-full ${sizes[size]} max-h-[90vh] my-auto flex flex-col bg-surface rounded-2xl border border-primary-100/60 shadow-soft-xl animate-menu-in`}
			>
				{/* Pinned Header */}
				<div className="flex items-start justify-between px-5 py-4 border-b border-primary-100/60 shrink-0">
					<div>
						<h3 className="text-base sm:text-lg font-bold text-text-primary leading-tight">
							{title}
						</h3>
						{description && (
							<p className="text-xs text-text-secondary mt-0.5">
								{description}
							</p>
						)}
					</div>
					<button
						type="button"
						onClick={onClose}
						className="p-1.5 text-text-secondary hover:text-text-primary hover:bg-primary-50 rounded-lg transition-colors shrink-0 ml-2 cursor-pointer"
					>
						<X className="w-5 h-5" />
					</button>
				</div>

				{/* Scrollable Content Body */}
				<div className="flex-1 overflow-y-auto px-5 py-4 scrollbar-hidden">
					{children}
				</div>

				{/* Optional Pinned Footer */}
				{footer && (
					<div className="px-5 py-3.5 border-t border-primary-100/60 bg-surface rounded-b-2xl shrink-0">
						{footer}
					</div>
				)}
			</div>
		</div>,
		document.body,
	);
}