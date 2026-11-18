/** Create a public component factory that keeps the constructor's argument and instance types. */
export type ComponentFactoryConstructor = new (...args: any[]) => any;

export type ComponentFactory<
    TConstructor extends ComponentFactoryConstructor,
    TDefinition,
> = ((...args: ConstructorParameters<TConstructor>) => InstanceType<TConstructor>) & {
    info: TDefinition;
};

export function MtCreateComponentFactory<
    TConstructor extends ComponentFactoryConstructor,
    TDefinition,
>(
    definition: TDefinition,
    ComponentClass: TConstructor,
): ComponentFactory<TConstructor, TDefinition> {
    const factory = (...args: ConstructorParameters<TConstructor>): InstanceType<TConstructor> =>
        new ComponentClass(...args);

    return Object.assign(factory, {info: definition}) as ComponentFactory<TConstructor, TDefinition>;
}
