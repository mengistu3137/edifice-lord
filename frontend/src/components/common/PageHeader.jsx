import React from "react";

export function PageHeader({ title, description, actions, children }) {
	return (
		<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-primary-100/70">
			<div>
				<h1 className="text-xl sm:text-2xl font-extrabold text-[#023270] tracking-tight">
					{title}
				</h1>
				{description && (
					<p className="text-xs text-text-secondary mt-1 max-w-2xl">
						{description}
					</p>
				)}
			</div>
			{(actions || children) && (
				<div className="flex items-center gap-2.5 shrink-0">
					{actions}
					{children}
				</div>
			)}
		</div>
	);
}