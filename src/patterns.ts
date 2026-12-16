const groups = [
	{
		name: 'Creational',
		bg: 'Как се създават обектите: кой го прави, кога и колко на брой.',
		en: 'How objects are created: who does it, when and how many.',
		patterns: ['Singleton', 'Factory Method', 'Abstract Factory', 'Builder', 'Prototype'],
	},
	{
		name: 'Structural',
		bg: 'Как се сглобяват класове и обекти в по-голяма структура, без да се пренаписват.',
		en: 'How classes and objects are combined into a larger structure without rewriting them.',
		patterns: ['Adapter', 'Bridge', 'Composite', 'Decorator', 'Facade', 'Flyweight', 'Proxy'],
	},
	{
		name: 'Behavioral',
		bg: 'Как обектите си разпределят работата и как един научава какво се е променило в друг.',
		en: 'How objects divide up the work and how one finds out what has changed in another.',
		patterns: [
			'Chain of Responsibility', 'Command', 'Iterator', 'Mediator', 'Memento',
			'Observer', 'State', 'Strategy', 'Template Method', 'Visitor',
		],
	},
	// Patterns from outside the GoF book: they arrange systems rather than classes.
	{
		name: 'Architectural',
		bg: 'Как отделни системи работят заедно, без да губят данни по пътя.',
		en: 'How separate systems work together without losing data on the way.',
		patterns: ['Outbox'],
	},
] as const;

export type Pattern = (typeof groups)[number]['patterns'][number];
export const patternsHome = 'design-patterns';

// Only published lessons participate in Starlight pagination.
const published: Partial<Record<Pattern, string>> = {
	Singleton: 'creational/singleton',
	Strategy: 'behavioral/strategy',
	Outbox: 'architectural/outbox',
};

export const patternGroups = groups.map((group, i) => ({
	...group,
	label: `${i + 1}. ${group.name}`,
	patterns: group.patterns.map((name, j) => ({
		name,
		label: `${i + 1}.${j + 1} ${name}`,
		slug: published[name] && `${patternsHome}/${published[name]}`,
	})),
}));
