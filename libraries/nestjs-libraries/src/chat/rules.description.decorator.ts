import 'reflect-metadata';

export function Rules(description: string) {
  return function (target: any) {
    // Keep provider metadata used by social integrations without restoring AI chat or agent runtime.
    Reflect.defineMetadata(
      'custom:rules:description',
      description,
      target
    );
  };
}
