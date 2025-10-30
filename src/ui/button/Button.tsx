import { Text } from 'src/ui/text';

import styles from './Button.module.scss';
import { clsx } from 'clsx';

type ButtonProps = {
	title: string;
	htmlType?: 'button' | 'submit' | 'reset';
	type: 'apply' | 'clear';
	onClick?: () => void;
};

export const Button = ({
	title,
	htmlType = 'button',
	type,
	onClick,
}: ButtonProps) => {
	return (
		<button
			className={clsx(
				styles.button,
				{ [styles.button_apply]: type === 'apply' },
				{ [styles.button_clear]: type === 'clear' }
			)}
			type={htmlType}
			onClick={onClick}>
			<Text weight={800} uppercase>
				{title}
			</Text>
		</button>
	);
};
