import $ from 'jquery';

const KEYWORD = 'jquery';

const form = $<HTMLFormElement>('[role="form"]');

const field = $<HTMLInputElement>('[role="input"]');
const error = $<HTMLParagraphElement>('[role="alert"]');

const feedback = $<HTMLElement>('[role="region"]');
const feedbackValid = $<HTMLParagraphElement>('[role="status"][data-valid="true"]');
const feedbackInvalid = $<HTMLParagraphElement>('[role="status"][data-valid="false"]');
const feedbackOutput = feedback.find<HTMLOutputElement>('output');

form.on('submit', (event) => {
  event.preventDefault();

  feedbackValid.prop('hidden', true);
  feedbackInvalid.prop('hidden', true);
  feedbackOutput.empty();

  const formData = form.serializeArray();
  const queryField = formData.find(({ name }) => name === 'query');
  const query = queryField?.value?.trim();

  if (!queryField || !query) {
    field.attr('aria-invalid', 'true');
    error.prop('hidden', false);

    return;
  }

  field.attr('aria-invalid', 'false');
  error.prop('hidden', true);

  const isMatching = query.toLocaleLowerCase() === KEYWORD;

  feedbackOutput.text(query);
  feedbackValid.prop('hidden', !isMatching);
  feedbackInvalid.prop('hidden', isMatching);
});
