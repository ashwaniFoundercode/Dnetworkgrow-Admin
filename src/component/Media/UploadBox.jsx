// UploadBox: Choose a folder and an image, then upload.
import { Controller, useForm, useWatch } from "react-hook-form";
import Button from "../reusableComponent/Button";
import FormField from "../reusableComponent/FormField";
import SectionHeading from "../reusableComponent/SectionHeading";
import { FadeUp } from "../reusableComponent/MotionWrapper";
import { buildRules } from "../../Validator/formValidator";

const UploadBox = ({ folders, upload, onUpload }) => {
  const { control, handleSubmit, resetField } = useForm({
    defaultValues: {
      folder: folders[0]?.value || "",
      file: null,
    },
    mode: "onTouched",
    reValidateMode: "onChange",
  });
  const selectedFolder = useWatch({ control, name: "folder" });

  const handleUpload = (values) => {
    onUpload(values.file, values.folder);
    resetField("file");
  };

  return (
    <FadeUp>
      <div className="bg-white rounded-2xl border border-border-soft shadow-xs p-5">
        <SectionHeading title="Upload Image" subtitle={upload.hint} />

        <form onSubmit={handleSubmit(handleUpload)} noValidate>
          <div className="grid grid-cols-1 gap-3 mt-4 sm:grid-cols-2">
            <Controller
              name="folder"
              control={control}
              rules={buildRules({
                name: "folder",
                label: "Image folder",
                type: "select",
                required: true,
                options: folders,
              })}
              render={({ field, fieldState }) => (
                <FormField
                  label="Image folder"
                  name="image_folder"
                  type="select"
                  options={folders}
                  value={field.value}
                  onValueChange={field.onChange}
                  onBlur={field.onBlur}
                  error={fieldState.error?.message}
                  required
                />
              )}
            />
            <Controller
              name="file"
              control={control}
              rules={buildRules({
                name: "file",
                label: "Image",
                type: "image",
                required: true,
                maxFileSize: upload.maxSizeMb * 1024 * 1024,
              })}
              render={({ field, fieldState }) => (
                <FormField
                  label="Image"
                  name="upload_image"
                  type="image"
                  registration={field}
                  value={field.value}
                  onValueChange={field.onChange}
                  onBlur={field.onBlur}
                  error={fieldState.error?.message}
                  hint={`JPG, PNG, or WebP. Maximum size ${upload.maxSizeMb} MB.`}
                  required
                />
              )}
            />
            <div className="flex items-center justify-between gap-3 sm:col-span-2">
              <p className="text-xs text-text-muted">
                Image path is saved as uploads/{selectedFolder}/filename
              </p>
              <Button
                type="submit"
                className="whitespace-nowrap"
                label="Upload Image"
                icon="Upload"
              />
            </div>
          </div>
        </form>
      </div>
    </FadeUp>
  );
};

export default UploadBox;
