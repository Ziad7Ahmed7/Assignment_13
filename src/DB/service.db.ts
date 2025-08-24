import { Model, FilterQuery, PopulateOptions } from "mongoose";

type PopulateType = PopulateOptions | PopulateOptions[] | string[];

export const findOne = async <T>({
  model,
  filter = {},
  select = "",
  populate = [],
}: {
  model: Model<T>;
  filter?: FilterQuery<T>;
  select?: string;
  populate?: PopulateType;
}): Promise<T | null> => {
  return await model.findOne(filter).select(select).populate(populate);
};

export const findById = async <T>({
  model,
  id,
  select = "",
  populate = [],
}: {
  model: Model<T>;
  id: string;
  select?: string;
  populate?: PopulateType;
}): Promise<T | null> => {
  return await model.findById(id).select(select).populate(populate);
};

export const create = async <T>({
  model,
  data = [{}] as Partial<T>[],
}: {
  model: Model<T>;
  data: Partial<T>[];
}): Promise<T[]> => {
  return await model.create(data);
};
