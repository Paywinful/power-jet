import React from "react"
import * as TabsPrimitives from "@radix-ui/react-tabs"

import { cx, focusRing } from "@/lib/utils"

const Tabs = (
    props: Omit<
        React.ComponentPropsWithoutRef<typeof TabsPrimitives.Root>,
        "orientation"
    >,
) => {
    return <TabsPrimitives.Root tremor-id="tremor-raw" {...props} />
}

Tabs.displayName = "Tabs"

type TabsListVariant = "line" | "solid"

const TabsListVariantContext = React.createContext<TabsListVariant>("line")

interface TabsListProps
    extends React.ComponentPropsWithoutRef<typeof TabsPrimitives.List> {
    variant?: TabsListVariant
}

const variantStyles: Record<TabsListVariant, string> = {
    line: cx(
        "flex items-center justify-start border-b",
        "border-gray-200 dark:border-gray-800",
    ),
    solid: cx(
        "flex bg-gray-100 dark:bg-gray-800 rounded-xl p-1",
    ),
}

const TabsList = React.forwardRef<
    React.ElementRef<typeof TabsPrimitives.List>,
    TabsListProps
>(({ className, variant = "line", children, ...props }, forwardedRef) => (
    <TabsPrimitives.List
        ref={forwardedRef}
        className={cx(variantStyles[variant], className)}
        {...props}
    >
        <TabsListVariantContext.Provider value={variant}>
            {children}
        </TabsListVariantContext.Provider>
    </TabsPrimitives.List>
))

TabsList.displayName = "TabsList"

function getVariantStyles(tabVariant: TabsListVariant) {
    switch (tabVariant) {
        case "line":
            return cx(
                "-mb-px items-center justify-center whitespace-nowrap border-b-2 border-transparent px-3 pb-2 text-sm font-medium transition-all",
                "text-gray-500 dark:text-gray-500",
                "hover:text-gray-700 hover:dark:text-gray-400",
                "hover:border-gray-300 hover:dark:border-gray-400",
                "data-[state=active]:border-blue-500 data-[state=active]:text-blue-500",
                "data-[state=active]:dark:border-blue-500 data-[state=active]:dark:text-blue-500",
                "data-[disabled]:pointer-events-none",
                "data-[disabled]:text-gray-300 data-[disabled]:dark:text-gray-700",
            )
        case "solid":
            return cx(
                "px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-x-1.5",
                "text-gray-500 dark:text-gray-400",
                "hover:text-gray-700 hover:dark:text-gray-200",
                "data-[state=active]:bg-white data-[state=active]:text-gray-900 data-[state=active]:shadow-sm",
                "data-[state=active]:dark:bg-gray-700 data-[state=active]:dark:text-white",
                "data-[disabled]:pointer-events-none data-[disabled]:text-gray-400 data-[disabled]:opacity-50 data-[disabled]:dark:text-gray-600",
            )
    }
}

const TabsTrigger = React.forwardRef<
    React.ElementRef<typeof TabsPrimitives.Trigger>,
    React.ComponentPropsWithoutRef<typeof TabsPrimitives.Trigger>
>(({ className, children, ...props }, forwardedRef) => {
    const variant = React.useContext(TabsListVariantContext)
    return (
        <TabsPrimitives.Trigger
            ref={forwardedRef}
            className={cx(getVariantStyles(variant), focusRing, className)}
            {...props}
        >
            {children}
        </TabsPrimitives.Trigger>
    )
})

TabsTrigger.displayName = "TabsTrigger"

const TabsContent = React.forwardRef<
    React.ElementRef<typeof TabsPrimitives.Content>,
    React.ComponentPropsWithoutRef<typeof TabsPrimitives.Content>
>(({ className, ...props }, forwardedRef) => (
    <TabsPrimitives.Content
        ref={forwardedRef}
        className={cx("outline-none", focusRing, className)}
        {...props}
    />
))

TabsContent.displayName = "TabsContent"

export { Tabs, TabsContent, TabsList, TabsTrigger }