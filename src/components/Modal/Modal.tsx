import clsx from 'clsx';
import ReactModal from 'react-modal';
import type { FC, ReactNode } from 'react';

import './Modal.scss';

export interface ModalProps {
	isOpen: boolean;
	children: ReactNode;
	title: string | ReactNode;
	onClose: VoidFunction;
	className?: string;
	hasCloseButton?: boolean;
}

export const BaseModal: FC<ModalProps> = ({
	isOpen,
	title,
	className,
	hasCloseButton = true,
	onClose,
	children
}) => {
	return (
		<ReactModal
			className={clsx('b-modal', className)}
			isOpen={isOpen}
			onRequestClose={onClose}
			overlayClassName="modal-overlay"
		>
			<div className="b-modal__header">
				{title}
				{
					hasCloseButton && (
						<button className="b-modal__close" onClick={onClose}>
							<svg viewBox="0 0 13 22" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path
									d="M11 2L2 11L11 20"
									stroke="white"
									strokeWidth="3"
									strokeLinecap="round"
									strokeLinejoin="round"
								/>
							</svg>
						</button>
					)
				}
			</div>
			<div className="b-modal__content">
				{children}
			</div>
		</ReactModal>
	);
};

export interface ModalTableRow {
	title: string | ReactNode;
	description: string | ReactNode;
}

export interface ModalTableProps {
	rows: ModalTableRow[];
}

const ModalTable: FC<ModalTableProps> = ({ rows }) => {
	return (
		<>
			{
				rows.map((row, index) => (
					<div key={index} className="b-modal__row">
						<div className="b-modal__row-title">{row.title}</div>
						<div className="b-modal__row-desc">{row.description}</div>
					</div>
				))
			}
		</>
	);
};

const Modal = Object.assign(BaseModal, {
	Table: ModalTable
});

export { Modal };
