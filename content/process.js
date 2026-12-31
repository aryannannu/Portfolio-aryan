/* the double diamond: [step, question, what I do, what comes out] */
export const phases = [
  ['Discover', 'What is really going on here?', 'I talk to the people who do the work, study the current system and collect every rule, exception and workaround.', 'A list of facts, and a separate list of guesses.'],
  ['Define', 'Which problem is worth solving?', 'I map the roles, records and hand-offs on one page. Then we agree on what we will not build.', 'One problem, written in one sentence.'],
  ['Explore', 'How else could this work?', 'I sketch several flows side by side. AI helps me widen the options, and I compare what each one asks of the user.', 'Two or three directions worth testing.'],
  ['Refine', 'Does it hold up on a bad day?', 'I prototype the strongest one and try it with missing data, errors and slow connections. Then I remove what is not needed.', 'One design, with every state covered.'],
  ['Ship and learn', 'Did it get easier?', 'I guide developers through the build, check the real product and take what we learn back to the first step.', 'A released feature, and the next good question.'],
];
export const steps = [['Align', 'Agree on the business goal, the users, the limits and what is out of scope.'], ['Frame', 'Define the real problem, the roles, the key records and what success looks like.'], ['Structure', 'Create the information architecture, the core flows and the interaction rules.'], ['Explore', 'Compare layouts and workflows in low fidelity, while changing them is cheap.'], ['Design', 'Build the UI system, components, states, responsive behaviour and prototypes.'], ['Collaborate', 'Review feasibility with developers, document behaviour and support the build.'], ['Learn', 'Review the built product and use real feedback to decide what comes next.']];
/* [stage, AI helps with, I stay responsible for] */
export const aiStages = [
  ['Understand', 'Summarising notes I supply, grouping themes and generating questions.', 'Checking the source, protecting confidential data and separating evidence from assumption.'],
  ['Explore', 'Alternative flows, interface concepts, copy directions and edge-case prompts.', 'Choosing a direction, and checking product logic, user needs and feasibility.'],
  ['Prototype', 'Scaffolding for screens, sample data, interaction states and testable prototypes.', 'Accessibility, consistent behaviour, realistic states and whether it can really be used.'],
  ['Align the build', 'Drafts of specifications, acceptance criteria and component documentation.', 'Technical accuracy, agreement with developers and implementation trade-offs.'],
  ['Improve', 'Organising feedback and preparing options for the next version.', 'Interpreting feedback, validating changes and judging whether anything got better.'],
];
export const teamSteps = [['brief', 'Brief', 'One page: the problem, the people and the limits.'], ['align', 'Align', 'Design and development agree on scope and risk.'], ['review', 'Review', 'Early and often, against the brief and not on taste.'], ['handoff', 'Handoff', 'States, edge cases and behaviour, written down.'], ['iterate', 'Iterate', 'Check the built version, then adjust it together.']];
