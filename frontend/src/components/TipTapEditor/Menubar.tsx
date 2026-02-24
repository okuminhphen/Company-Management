import { Editor } from "@tiptap/core";
import { MarkButton } from "@/components/tiptap-ui/mark-button";
import { TextAlignButton } from "@/components/tiptap-ui/text-align-button";
import { DropdownAlignButton } from "@/components/customComponents/DropDownTextAlignButton/DropDownTextAlignButton";
import { DropdownMarkButton } from "@/components/customComponents/DropDownMarkButton/DropDownMarkButton";
import { LinkPopover } from "@/components/tiptap-ui/link-popover";
import { ImageUploadButton } from "@/components/tiptap-ui/image-upload-button";
import { UndoRedoButton } from "@/components/tiptap-ui/undo-redo-button";
import { Button } from "@/components/tiptap-ui-primitive/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
} from "@/components/tiptap-ui-primitive/dropdown-menu";

type MenuBarProps = {
  editor: Editor | null;
};

const MenuBar = ({ editor }: MenuBarProps) => {
  const handleMenuButtonOnClick = (e: React.MouseEvent) => {
    e.preventDefault();
    console.log("item ");
  };

  if (!editor) {
    return null;
  }

  return (
    <div className="control-group flex">
      <div className="mark-buttons-group flex">
        <MarkButton type="bold" editor={editor} />
        <MarkButton type="italic" editor={editor} />
        <MarkButton type="underline" editor={editor} />
        <DropdownMarkButton editor={editor} />
      </div>
      <div className="divider"></div>

      <div className="block-buttons-group flex">
        <TextAlignButton align="left" editor={editor} />
        <TextAlignButton align="center" editor={editor} />
        <DropdownAlignButton editor={editor} />
      </div>

      <div className="divider"></div>

      <div className="media-buttons-group flex ml-50">
        <LinkPopover editor={editor} />
        <ImageUploadButton text="Add" editor={editor} />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button data-style="ghost" onClick={handleMenuButtonOnClick}>
              <svg
                width="20"
                height="14"
                viewBox="0 0 20 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M14.5 8H8.5V14H6.5V8H0.5V6H6.5V0H8.5V6H14.5V8ZM19.5 12.5C19.5 12.7967 19.412 13.0867 19.2472 13.3334C19.0824 13.58 18.8481 13.7723 18.574 13.8858C18.2999 13.9993 17.9983 14.0291 17.7074 13.9712C17.4164 13.9133 17.1491 13.7704 16.9393 13.5607C16.7296 13.3509 16.5867 13.0836 16.5288 12.7926C16.4709 12.5017 16.5007 12.2001 16.6142 11.926C16.7277 11.6519 16.92 11.4176 17.1666 11.2528C17.4133 11.088 17.7033 11 18 11C18.3978 11 18.7794 11.158 19.0607 11.4393C19.342 11.7206 19.5 12.1022 19.5 12.5ZM19.5 8.5C19.5 8.79667 19.412 9.08668 19.2472 9.33335C19.0824 9.58003 18.8481 9.77229 18.574 9.88582C18.2999 9.99935 17.9983 10.0291 17.7074 9.97118C17.4164 9.9133 17.1491 9.77044 16.9393 9.56066C16.7296 9.35088 16.5867 9.08361 16.5288 8.79264C16.4709 8.50166 16.5007 8.20006 16.6142 7.92597C16.7277 7.65189 16.92 7.41762 17.1666 7.2528C17.4133 7.08797 17.7033 7 18 7C18.3978 7 18.7794 7.15804 19.0607 7.43934C19.342 7.72064 19.5 8.10218 19.5 8.5ZM19.5 4.5C19.5 4.79667 19.412 5.08668 19.2472 5.33335C19.0824 5.58003 18.8481 5.77229 18.574 5.88582C18.2999 5.99935 17.9983 6.02906 17.7074 5.97118C17.4164 5.9133 17.1491 5.77044 16.9393 5.56066C16.7296 5.35088 16.5867 5.08361 16.5288 4.79264C16.4709 4.50166 16.5007 4.20006 16.6142 3.92597C16.7277 3.65189 16.92 3.41762 17.1666 3.2528C17.4133 3.08797 17.7033 3 18 3C18.3978 3 18.7794 3.15804 19.0607 3.43934C19.342 3.72064 19.5 4.10218 19.5 4.5Z"
                  fill="black"
                />
              </svg>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuItem asChild>
                <Button data-style="ghost" onClick={handleMenuButtonOnClick}>
                  Menu Item 1
                </Button>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Button data-style="ghost" onClick={handleMenuButtonOnClick}>
                  Menu Item 2
                </Button>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="tiptap-button-group" data-orientation="horizontal">
        <UndoRedoButton action="undo" editor={editor} />
        <UndoRedoButton action="redo" editor={editor} />
      </div>
      <div className="menu-button-group mr-70">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button data-style="ghost" onClick={handleMenuButtonOnClick}>
              <svg
                width="4"
                height="14"
                viewBox="0 0 4 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M3.5 12C3.5 12.8 2.8 13.5 2 13.5C1.2 13.5 0.5 12.8 0.5 12C0.5 11.2 1.2 10.5 2 10.5C2.8 10.5 3.5 11.2 3.5 12ZM3.5 7C3.5 7.8 2.8 8.5 2 8.5C1.2 8.5 0.5 7.8 0.5 7C0.5 6.2 1.2 5.5 2 5.5C2.8 5.5 3.5 6.2 3.5 7ZM3.5 2C3.5 2.8 2.8 3.5 2 3.5C1.2 3.5 0.5 2.8 0.5 2C0.5 1.2 1.2 0.5 2 0.5C2.8 0.5 3.5 1.2 3.5 2Z"
                  fill="black"
                />
              </svg>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuItem asChild>
                <Button data-style="ghost" onClick={handleMenuButtonOnClick}>
                  Menu Item 1
                </Button>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Button data-style="ghost" onClick={handleMenuButtonOnClick}>
                  Menu Item 2
                </Button>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};

export default MenuBar;
