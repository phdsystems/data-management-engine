import Button from "./Button"

export default {
  title: "UI/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
}

export const Default = {
  args: {
    children: "Button",
  },
}

export const Primary = {
  args: {
    children: "Primary Button",
    variant: "primary",
  },
}

export const Success = {
  args: {
    children: "Success Button",
    variant: "success",
  },
}

export const Danger = {
  args: {
    children: "Danger Button",
    variant: "danger",
  },
}

export const Disabled = {
  args: {
    children: "Disabled Button",
    disabled: true,
  },
}

