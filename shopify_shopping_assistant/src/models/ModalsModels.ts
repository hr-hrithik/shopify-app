export interface ConfirmationModalModel {
  title: string;
  subTitle?: string;
  handleConfirm: () => void;
  handleCancel: () => void;
  confirmationInProgress?: boolean;
}
