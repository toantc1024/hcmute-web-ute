import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTrigger,
  DrawerDescription,
  DrawerTitle,
} from "@/components/ui/drawer";
import { siteConfig } from "@/lib/config";
import Link from "next/link";
import { ArrowRightIcon, ChevronDown } from "lucide-react";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useState } from "react";

export default function DrawerDemo() {
  const [isOpen, setIsOpen] = useState(false);

  const handleLogin = async () => {
    setIsOpen(false);
  };

  const handleLogout = async () => {
    // await logout();
    setIsOpen(false);
  };

  return (
    <Drawer open={isOpen} onOpenChange={setIsOpen}>
      <DrawerTrigger asChild>
        <Button variant="outline" size="icon">
          {/* <IoMenuSharp className="text-xl" /> */}
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerTitle>
          <VisuallyHidden>Navigation</VisuallyHidden>
        </DrawerTitle>
        <DrawerDescription>
          <VisuallyHidden>Navigation</VisuallyHidden>
        </DrawerDescription>
        <DrawerHeader className="px-6 text-left">
          <div className="mb-6 flex justify-center items-center w-full">
            <Link
              href="/"
              title="brand-logo"
              className="relative flex items-center space-x-2"
              onClick={() => setIsOpen(false)}
            >
              <img
                src="/logo/square-logo.png"
                alt="Logo"
                className="w-auto h-[60px]"
              />
            </Link>
          </div>
          <nav className="max-h-[60vh] overflow-y-auto w-full">
            <ul className="space-y-2 w-full">
              {siteConfig.header.map((item, index) => (
                <li key={index} className="w-full">
                  {item.trigger ? (
                    <Collapsible className="group/collapsible w-full text-left">
                      <CollapsibleTrigger className="flex w-full items-center justify-between py-2 text-lg font-semibold hover:text-primary transition-colors">
                        {item.trigger}
                        <ChevronDown className="h-4 w-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-180" />
                      </CollapsibleTrigger>
                      <CollapsibleContent className="space-y-3 pt-2">
                        {item.content?.main && (
                          <Link
                            href={item.content.main.href || "#"}
                            className="block group pl-4"
                            onClick={() => setIsOpen(false)}
                          >
                            <div className="font-medium text-primary group-hover:underline">
                              {item.content.main.title}
                            </div>
                            <div className="text-sm text-muted-foreground line-clamp-2">
                              {item.content.main.description}
                            </div>
                          </Link>
                        )}
                        {item.content?.items?.map((sub, i) => (
                          <Link
                            key={i}
                            href={sub.href || "#"}
                            className="block pl-4 py-1 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                            onClick={() => setIsOpen(false)}
                          >
                            {sub.title}
                          </Link>
                        ))}
                      </CollapsibleContent>
                    </Collapsible>
                  ) : (item as any).label === "Liên hệ" ? (
                    <></>
                  ) : (
                    <Link
                      href={item.href || ""}
                      className="block py-2 text-lg font-semibold hover:text-primary transition-colors text-left"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.trigger}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </DrawerHeader>
        <DrawerFooter className="px-6 pb-8">
          <Button
            effect="expandIcon"
            className="rounded-3xl cursor-pointer w-full"
            icon={ArrowRightIcon}
            iconPlacement="right"
            onClick={handleLogin}
          >
            Đăng nhập
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
