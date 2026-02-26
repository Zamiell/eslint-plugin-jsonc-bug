# `eslint-plugin-json-bug`

Steps to reproduce:

```sh
git clone git@github.com:Zamiell/eslint-plugin-jsonc-bug.git
cd eslint-plugin-jsonc-bug.git
npm ci
npx tsc eslint.config.mjs --allowJs --noEmit --skipLibCheck
```

You get this error:

```txt
eslint.config.mjs:9:5 - error TS2322: Type '{ meta: typeof meta_d_exports; configs: { base: Config<RulesConfig>[]; "recommended-with-json": Config<RulesConfig>[]; "recommended-with-jsonc": Config<...>[]; ... 8 more ...; "flat/all": Config<...>[]; }; rules: { ...; }; languages: { ...; }; }' is not assignable to type 'Plugin'.
  Types of property 'rules' are incompatible.
    Type '{ [key: string]: RuleModule<unknown[]>; }' is not assignable to type 'Record<string, RuleDefinition<RuleDefinitionTypeOptions>>'.
      'string' index signatures are incompatible.
        Type 'RuleModule<unknown[]>' is not assignable to type 'RuleDefinition<RuleDefinitionTypeOptions>'.
          Types of property 'create' are incompatible.
            Type '(context: RuleContext<{ LangOptions: JSONCLanguageOptions; Code: JSONCSourceCode; RuleOptions: unknown[]; Node: JSONNode; MessageIds: string; }>) => RuleListener' is not assignable to type '(context: RuleContext<{ LangOptions: LanguageOptions; Code: SourceCode<{ LangOptions: LanguageOptions; RootNode: unknown; SyntaxElementWithLoc: unknown; ConfigNode: unknown; }>; RuleOptions: unknown[]; Node: unknown; MessageIds: string; }>) => RuleVisitor'.
              Types of parameters 'context' and 'context' are incompatible.
                Type 'RuleContext<{ LangOptions: LanguageOptions; Code: SourceCode<{ LangOptions: LanguageOptions; RootNode: unknown; SyntaxElementWithLoc: unknown; ConfigNode: unknown; }>; RuleOptions: unknown[]; Node: unknown; MessageIds: string; }>' is not assignable to type 'RuleContext<{ LangOptions: JSONCLanguageOptions; Code: JSONCSourceCode; RuleOptions: unknown[]; Node: JSONNode; MessageIds: string; }>'.
                  Types of property 'sourceCode' are incompatible.
                    Type 'SourceCode<{ LangOptions: LanguageOptions; RootNode: unknown; SyntaxElementWithLoc: unknown; ConfigNode: unknown; }>' is not assignable to type 'JSONCSourceCode'.
                      Type 'TextSourceCode<{ LangOptions: LanguageOptions; RootNode: unknown; SyntaxElementWithLoc: unknown; ConfigNode: unknown; }>' is missing the following properties from type 'JSONCSourceCode': #private, hasBOM, parserServices, tokenStore, and 34 more.

9     jsonc: esLintPluginJSONC,
      ~~~~~


Found 1 error in eslint.config.mjs:9
```
