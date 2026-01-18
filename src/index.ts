import $ from "jquery";

import "./style.css";

const form = $<HTMLFormElement>('[role="form"]');
const field = $<HTMLInputElement>('[role="input"]');
const error = $<HTMLInputElement>('[role="alert"]');
const feedbackValid = $<HTMLParagraphElement>(
  '[role="status"][data-valid="true"]',
);
const feedbackValidOutput = feedbackValid.find<HTMLOutputElement>("output");
const feedbackInvalid = $<HTMLParagraphElement>(
  '[role="status"][data-valid="false"]',
);
const feedbackInvalidOutput = feedbackInvalid.find<HTMLOutputElement>("output");

const KEYWORD = "jquery";

form.on("submit", (event) => {
  event.preventDefault();

  feedbackValid.attr("hidden", "true");
  feedbackInvalid.attr("hidden", "true");
  feedbackValidOutput.empty();
  feedbackInvalidOutput.empty();

  const formData = form.serializeArray();
  const queryField = formData.find(({ name }) => name === "query");
  const query = queryField?.value;

  if (!queryField || !query) {
    field.attr("aria-invalid", "true");
    error.removeAttr("hidden");
  } else {
    field.attr("aria-invalid", "false");
    error.attr("hidden", "true");

    feedbackValidOutput.text(query);
    feedbackInvalidOutput.text(query);

    if (query.toLocaleLowerCase() === KEYWORD) {
      feedbackValid.removeAttr("hidden");
      feedbackInvalid.attr("hidden", "true");
    } else {
      feedbackInvalid.removeAttr("hidden");
      feedbackValid.attr("hidden", "true");
    }
  }
});
