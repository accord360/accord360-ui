"use client";
import { useI18n } from "../i18n.js";
import { useThemeAttributes } from "../lib/use-theme-attributes.js";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "./ui/alert-dialog.js";
import { Button } from "./accord-button.js";
export function FormFailure({
  message,
  conflict,
  onReload,
}: {
  message: string | null;
  conflict: boolean;
  onReload: () => void;
}) {
  const { t } = useI18n();
  const appearance = useThemeAttributes();
  if (!message) return null;
  return (
    <div className="a360-stack">
      <p role="alert" className="a360-error">
        {message}
      </p>
      {conflict && (
        <>
          <p className="a360-hint">
            {t("failure.preserved")}
          </p>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button type="button" variant="secondary">
                {t("failure.reload")}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent {...appearance}>
              <AlertDialogHeader>
                <AlertDialogTitle>{t("failure.title")}</AlertDialogTitle>
                <AlertDialogDescription>
                  {t("failure.description")}
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>{t("failure.cancel")}</AlertDialogCancel>
                <AlertDialogAction onClick={onReload}>{t("failure.confirm")}</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </>
      )}
    </div>
  );
}
