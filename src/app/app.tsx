import { CSSProperties, useState } from 'react';
import { Article } from '../components/article/Article';
import { ArticleParamsForm } from '../components/article-params-form/ArticleParamsForm';
import {
	defaultArticleState,
	ArticleStateType,
} from '../constants/articleProps';

import styles from '../styles/index.module.scss';

const App = () => {
	const [isOpen, setIsOpen] = useState(false);
	const [articleState, setArticleState] =
		useState<ArticleStateType>(defaultArticleState);

	const handleFormToggle = () => {
		setIsOpen(!isOpen);
	};

	const handleApply = (newState: ArticleStateType) => {
		setArticleState(newState);
		setIsOpen(false);
	};

	const handleReset = () => {
		setArticleState(defaultArticleState);
		setIsOpen(false);
	};

	return (
		<main
			className={styles.main}
			style={
				{
					'--font-family': articleState.fontFamilyOption.value,
					'--font-color': articleState.fontColor.value,
					'--font-size': articleState.fontSizeOption.value,
					'--bg-color': articleState.backgroundColor.value,
					'--container-width': articleState.contentWidth.value,
				} as CSSProperties
			}>
			<ArticleParamsForm
				isOpen={isOpen}
				currentState={articleState}
				onToggle={handleFormToggle}
				onApply={handleApply}
				onReset={handleReset}
			/>
			<Article />
		</main>
	);
};

export default App;
